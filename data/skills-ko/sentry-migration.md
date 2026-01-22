---
name: sentry-migration
description: "Sentry에서 Django 데이터베이스 마이그레이션 생성 가이드입니다. 새 모델, 필드, 인덱스 추가 또는 스키마 수정 시 사용합니다. 안전한 마이그레이션 관행과 충돌 해결을 다룹니다."
---

# Sentry Django 마이그레이션 가이드

Sentry에서 Django 데이터베이스 마이그레이션 생성 및 관리 방법입니다.

## 마이그레이션 생성

### 기본 명령
```bash
sentry django makemigrations
```

### 특정 앱 대상
```bash
sentry django makemigrations app_name
```

### 빈 마이그레이션 (커스텀 작업용)
```bash
sentry django makemigrations --empty app_name
```

## 중요 가이드라인

### 새 컬럼
`default=<value>` 대신 `db_default=<value>` 사용:
```python
new_field = models.CharField(db_default="value")
# nullable 컬럼의 경우
nullable_field = models.CharField(null=True, db_default=None)
```

### 인덱스 생성
대형 테이블의 경우, 타임아웃 방지를 위해 배포 후 플래그 설정:
```python
class Migration(migrations.Migration):
    is_post_deployment = True  # 인덱스 생성이 5초 타임아웃 초과 가능
```

### 안전한 필드 삭제 (2단계 프로세스)

**1단계: 대기 상태로 이동**
```python
SafeRemoveField(
    model_name="mymodel",
    name="field_to_remove",
    deletion_action=DeletionAction.MOVE_TO_PENDING,
)
```

**2단계: 삭제 (다음 배포에서)**
```python
SafeRemoveField(
    model_name="mymodel",
    name="field_to_remove",
    deletion_action=DeletionAction.DELETE,
)
```

### 안전한 테이블 삭제
동일한 2단계 접근방식으로 `SafeDeleteModel` 사용.

### 이름 변경
PostgreSQL에서 직접 이름 변경 피하기. 대신 사용:
- 필드 이름은 `db_column`
- 테이블 이름은 `Meta.db_table`

## 충돌 해결

마이그레이션 락파일 충돌 발생 시:
```bash
bin/update-migration <migration_name>
```

자동으로 수행되는 작업:
- 마이그레이션 이름 변경
- 의존성 업데이트
- 락파일 이슈 해결
