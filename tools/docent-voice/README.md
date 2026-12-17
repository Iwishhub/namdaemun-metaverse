# 도슨트 녹음 맞추기 (tools/docent-voice)

시대별 투어(1897·1950·1970) 도슨트가 하는 모든 문장을 언어별로 녹음해 `vox/doc_<lang>.mp3`에 묶고,
index.html의 `const DOCX={"ko":{...},"en":{...}}` 표(문장 → [바이트 위치, 길이])로 찾아 씁니다.

**한국어 도슨트 문장을 고치면** 영어 번역(I18N / XD 표)도 함께 고친 뒤 아래 두 줄을 돌립니다.
바뀐 문장만 새로 녹음하고, 그대로인 문장은 기존 녹음을 씁니다.

    for l in ko en ja zh; do python3 tools/docent-voice/sync.py . $l --report out/; done

- `--check`: 녹음 없는 문장·쓰이지 않는 녹음만 알려 주고 끝냅니다(빠짐이 있으면 종료 코드 1).
- 번역이 없는 문장(한글이 남은 문장)이 있으면 녹음하지 않고 목록을 보여 주며 멈춥니다(종료 코드 2).
- 목소리: 한국어·영어는 Supertonic `supertonic-2`의 F1(같은 목소리), 일본어·중국어는 Kokoro-82M의 jf_alpha·zf_xiaoyi(Supertonic은 중국어가 없고 일본어 한자를 잘못 읽어요). 녹음마다 Whisper로 다시 받아 적어 자막과 대조하고, 일치도 0.97이 될 때까지 설정을 바꿔 최대 5번 다시 만듭니다.
- 읽기 규칙: `kon.py`(한국어 숫자·연도), `ken.py`(영어 연도 eighteen ninety-seven, 날짜, 숫자, 고유명사 발음 보정), `jan.py`(일본어: 한국 지명을 가타카나로, 4日·2時·3つ 읽기), `zhn.py`(중국어: 연도는 一九五四年처럼 한 자씩, 나머지는 六百年·一千家). 일본어는 음소, 중국어는 병음으로 자막과 비교해요.
- `legs.js`: 구간마다 걷는 시간과 도슨트가 고르는 말(이야기 / 장소 예고 / 바로 근처)을 뽑습니다. `node extract.js . en legs.json <three.min.js> legs.js`

필요한 것: python 패키지 `supertonic faster-whisper soundfile numpy`(일본어·중국어는 `kokoro-onnx "misaki[ja,zh]"` 와 github.com/thewh1teagle/kokoro-onnx 의 model-files-v1.0, `--kokoro-dir`), ffmpeg, node + playwright(Chromium).
cdnjs에 접속할 수 없는 환경에서는 `npm i three@0.128.0` 후 `--three node_modules/three/build/three.min.js`를 넘깁니다.
