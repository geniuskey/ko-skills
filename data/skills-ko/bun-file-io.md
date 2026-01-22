---
name: bun-file-io
description: "Bun 프로젝트에서 파일 읽기, 쓰기, 스캔, 삭제 등의 파일 작업 시 사용합니다. 선호되는 파일 API와 패턴을 요약하고 디렉토리용 파일시스템 헬퍼 사용 시점을 안내합니다."
---

# Bun 파일 I/O

Bun 프로젝트를 위한 선호 파일 API와 패턴입니다.

## 사용 시점

- Bun 프로젝트에서 파일 I/O나 스캔 작업 편집 시
- 디렉토리 작업이나 외부 도구 처리 시

## Bun 파일 API

### 파일 읽기
```typescript
// Bun.file(path)는 지연 로딩; 메서드 호출로 읽기
const file = Bun.file(path)
await file.text()        // 텍스트로 읽기
await file.json()        // JSON으로 파싱
await file.arrayBuffer() // 버퍼로 읽기
await file.bytes()       // Uint8Array로 읽기
await file.stream()      // ReadableStream 얻기
await file.exists()      // 존재 여부 확인
```

### 파일 메타데이터
```typescript
file.size  // 파일 크기(바이트)
file.type  // MIME 타입
file.name  // 파일 이름
```

### 파일 쓰기
```typescript
// Bun.write는 문자열, 버퍼, Blob, Response, 파일 지원
await Bun.write(dest, input)

// 증분 쓰기용
const writer = file.writer()
```

### 파일 삭제
```typescript
await Bun.file(path).delete()
```

### Glob으로 파일 스캔
```typescript
const glob = new Bun.Glob("**/*.ts")
const files = await Array.fromAsync(
  glob.scan({ cwd, absolute: true, onlyFiles: true, dot: false })
)
```

### 외부 도구 실행
```typescript
const binary = Bun.which("tool-name")
const proc = Bun.spawn([binary, ...args])
const output = await Bun.readableStreamToText(proc.stderr)
```

## node:fs 사용 시점

디렉토리 작업에는 `node:fs/promises` 사용:
- `mkdir`, `readdir`
- 재귀 작업

## 모범 사례

1. **파일 접근 시 Node fs보다 Bun API 선호**
2. **읽기 전 `Bun.file(...).exists()`로 존재 여부 확인**
3. **바이너리/대용량 파일은 `file.type`으로 MIME 확인**
4. **파일 스캔 시 Bun.Glob + `Array.fromAsync` 사용**
5. **경로 조작에 path.join/resolve 사용**
6. **가능하면 try/catch 대신 promise .catch() 선호**
