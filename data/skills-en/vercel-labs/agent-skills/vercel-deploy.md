---
name: Vercel 배포
description: "인증 없이 애플리케이션과 웹사이트를 Vercel에 즉시 배포. 프레임워크 자동 감지, 미리보기 URL 및 클레임 가능한 배포 링크 제공."
tags:
  - Vercel
  - 배포
  - 클라우드
---

# Vercel 배포 스킬

인증 없이 Vercel에 즉시 배포할 수 있는 스킬입니다.

## 주요 기능

- **자동 프레임워크 감지** - `package.json`에서 프레임워크 식별 (Next.js, React, Vue, Svelte, Express 등)
- **인증 불필요** - 미리보기 및 클레임 URL 즉시 반환
- **유연한 입력** - 디렉토리 또는 기존 `.tgz` 파일 허용
- **정적 사이트 지원** - `package.json` 없는 HTML 프로젝트 처리

## 배포 프로세스

1. 프로젝트 패키징 (`node_modules`, `.git` 제외)
2. 배포 서비스에 업로드
3. 사람이 읽을 수 있는 형식과 JSON 형식으로 배포 정보 반환

## 출력 정보

- 라이브 배포 접근을 위한 미리보기 URL
- Vercel 계정으로 소유권 이전을 위한 클레임 URL
- JSON 형식의 배포 및 프로젝트 ID

## 사용 명령어

```bash
bash /mnt/skills/user/vercel-deploy/scripts/deploy.sh [path]
```
