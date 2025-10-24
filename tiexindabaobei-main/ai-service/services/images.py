from __future__ import annotations

from typing import Dict, List, Optional
import os
import time

try:  # Optional at runtime; we'll gracefully fall back if not installed
    from volcengine.visual.VisualService import VisualService  # type: ignore
except Exception:  # noqa: BLE001
    VisualService = None  # type: ignore


# 简单内置画风 -> 提示词映射（可按需扩充/微调）
STYLE_TO_PROMPT: Dict[str, str] = {
    # 精选/常用
    "漫画 II": "highly-detailed anime illustration, clean lines, cel shading, vibrant colors",
    "主角": "portrait focus, cinematic lighting, shallow depth of field, hero framing",
    "质感": "photorealistic texture, soft lighting, rich detail, subtle film grain",
    "经典": "classic anime style, gentle gradients, soft highlights",
    "漫画": "manga style, black-and-white line art, screentone shading",
    "云梦泽": "chinese ancient style, hanfu, silk fabric, elegant accessories",
    "丹青": "traditional chinese ink wash painting, soft brush strokes, minimal palette",
    # 动漫
    "动画": "flat color animation style, clear silhouette, expressive",
    "美漫": "american comic style, bold ink, halftone texture",
    "平涂": "flat shading, large color blocks, minimal gradient",
    "卡通": "cartoon style, cute proportion, exaggerated expressions",
    # 写实
    "摄影": "photography, 50mm lens, natural light, realistic skin",
    "写真": "studio portrait, softbox lighting, high detail",
    "港风": "hong-kong retro style, neon lights, cinematic color grading",
    # 可爱
    "毛绒": "soft plush texture, fluffy, cute lighting",
}


def build_prompt(styles: List[str], user_prompt: str, auto_polish: bool = True) -> str:
    clipped = (styles or [])[:5]
    style_prompts = [STYLE_TO_PROMPT.get(s, s) for s in clipped]
    merged = ", ".join([p for p in style_prompts if p])
    base = f"{merged}. {user_prompt.strip()}" if user_prompt else merged
    if auto_polish:
        base += ", high quality, coherent composition, sharp details, pleasing color harmony"
    return base.strip()


def data_url_from_base64(image_base64: str) -> str:
    # 返回 data URL；入参是纯 base64
    return f"data:image/png;base64,{image_base64}"


def _visual_service_from_env() -> Optional["VisualService"]:
    if VisualService is None:
        return None
    ak = os.getenv("JIMENG_API_KEY") or os.getenv("VOLC_ACCESS_KEY")
    sk = os.getenv("JIMENG_API_SECRET") or os.getenv("VOLC_SECRET_KEY")
    endpoint = os.getenv("JIMENG_API_ENDPOINT", "https://visual.volcengineapi.com")
    region = os.getenv("JIMENG_REGION", "cn-north-1")
    if not ak or not sk:
        return None
    v = VisualService()  # type: ignore[call-arg]
    v.set_ak(ak)
    v.set_sk(sk)
    v.set_host(endpoint.replace("https://", "").replace("http://", ""))
    v.set_region(region)
    return v


def generate_with_jimeng(
    styles: List[str],
    user_prompt: str,
    reference_image_base64: Optional[str],
    auto_polish: bool,
) -> Optional[str]:
    """调用即梦（火山引擎 Visual）生成图片。

    返回：成功时返回纯 base64 字符串；失败/未配置时返回 None。
    """
    visual = _visual_service_from_env()
    if visual is None:
        return None

    submit_action = os.getenv("JIMENG_SUBMIT_ACTION", "CVSync2AsyncSubmitTask")
    get_action = os.getenv("JIMENG_GET_RESULT_ACTION", "CVSync2AsyncGetResult")
    req_key = os.getenv("JIMENG_REQ_KEY") or os.getenv("JIMENG_REQ_KEY_V40") or "jimeng_t2i_v40"

    final_prompt = build_prompt(styles, user_prompt, auto_polish)

    # 适配多种 SDK 请求形态：优先 params+form（小写 key），失败时退回单 dict（大写 key）
    params: Dict[str, object] = {"Action": submit_action, "Version": "2020-08-26"}
    form: Dict[str, object] = {"req_key": req_key, "prompt": final_prompt}
    if reference_image_base64:
        form["binary_data_base64"] = [reference_image_base64]

    task_id: Optional[str] = None
    try:
        try:
            submit_resp = visual.common_handler(params, form)  # type: ignore[attr-defined]
        except TypeError:
            # 某些版本只接受一个 dict
            submit_resp = visual.common_handler({**params, **{"ReqKey": req_key, "Prompt": final_prompt}})  # type: ignore[attr-defined]
        task_id = (submit_resp or {}).get("Result", {}).get("TaskId") if isinstance(submit_resp, dict) else None
        if not task_id:
            legacy: Dict[str, object] = {**params, **{"ReqKey": req_key, "Prompt": final_prompt}}
            if reference_image_base64:
                legacy["BinaryDataBase64"] = [reference_image_base64]
            submit_resp = visual.common_handler(legacy)  # type: ignore[attr-defined]
            task_id = (submit_resp or {}).get("TaskId") or (submit_resp or {}).get("Result", {}).get("TaskId")  # type: ignore[index]
    except Exception:
        task_id = None

    if not task_id:
        return None

    # 轮询结果
    for _ in range(90):
        try:
            p = {"Action": get_action, "Version": "2020-08-26"}
            f = {"task_id": task_id}
            try:
                get_resp = visual.common_handler(p, f)  # type: ignore[attr-defined]
            except TypeError:
                get_resp = visual.common_handler({**p, **{"TaskId": task_id}})  # type: ignore[attr-defined]
            result = (get_resp or {}).get("Result", {}) if isinstance(get_resp, dict) else {}
            status = result.get("Status") or result.get("StatusCode")
            if status == "SUCCESS" or status == 0:
                arr = result.get("BinaryDataBase64") or result.get("ImagesBase64") or []
                if isinstance(arr, list) and arr:
                    return arr[0]
                return None
            if status in {"FAILED", "CANCELED", -1}:
                return None
        except Exception:
            pass
        time.sleep(1)
    return None


