# Dev English Drill

실제 개발 업무 세션을 기반으로 영어 표현을 연습하는 웹 앱입니다.

## 기능

### Browse (`/`)
날짜별 Q&A 리스트를 한국어/영어 쌍으로 확인합니다.

### Quiz (`/quiz`)
한국어 질문 또는 답변을 보고 영어로 직접 타이핑한 뒤 정답과 비교합니다.
- 매 세션마다 문제 순서 셔플
- Question / Answer 탭으로 질문 연습 / 답변 연습 분리
- 진행률 표시

## 데이터 구조

`data/` 폴더에 날짜별 JSON 파일을 추가합니다.

```
data/
└── 2026-03-17-global-order.json
```

JSON 형식:

```json
{
  "date": "2026-03-17",
  "repo": "global-order",
  "source_files": ["30bd0af5.jsonl"],
  "pairs": [
    {
      "id": "1",
      "ko_question": "한국어 질문",
      "en_question": "English question",
      "ko_answer": "한국어 답변",
      "en_answer": "English answer"
    }
  ]
}
```

## 데이터 추가 방법

[claude-personal-skills](https://github.com/jh22j9/claude-personal-skills)의 `session-to-english` 스킬을 실행하면 JSON 파일이 자동 생성됩니다.

```
session-to-english global-order 2026-03-17
```

생성된 JSON 파일을 이 레포의 `data/` 폴더에 추가하고 push하면 Vercel이 자동 배포합니다.

## 로컬 실행

```bash
npm install
npm run dev
```

`http://localhost:3000`에서 확인합니다.

## 배포

Vercel에 연결된 레포로, `main` 브랜치에 push 시 자동 배포됩니다.
