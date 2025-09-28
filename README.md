# n8n + MongoDB Docker Compose 설정

이 프로젝트는 n8n과 MongoDB를 Docker Compose를 사용하여 로컬에서 실행할 수 있도록 구성한 것입니다.

## 구성 요소

- **n8n**: 워크플로우 자동화 도구 (기본 DB: SQLite)
- **MongoDB**: 워크플로우에서 사용할 NoSQL 데이터베이스

## 시작하기

### 1. 환경 변수 설정 (선택사항)

```bash
# .env.example을 .env로 복사 (선택사항)
cp .env.example .env

# 필요에 따라 .env 파일의 값들을 수정
```

> **참고**: .env 파일이 없어도 기본값으로 실행됩니다. 커스터마이징이 필요한 경우에만 .env 파일을 생성하세요.

### 2. Docker Compose 실행

```bash
# 백그라운드에서 실행 (권장)
docker compose up -d

# 또는 포그라운드에서 실행 (로그 확인용)
docker compose up
```

> **중요**: 이 설정은 헬스체크와 의존성 관리를 포함하여 안정적인 실행을 보장합니다.


### 3. 서비스 접근

- **n8n**: http://localhost:5678 (기본 설정)
- **MongoDB**: localhost:27017

### 4. MongoDB 연결 정보

- **호스트**: mongodb (컨테이너 내부) 또는 localhost (외부에서)
- **포트**: 27017
- **사용자명**: admin
- **비밀번호**: password123
- **데이터베이스**: n8n

## n8n에서 MongoDB 사용하기

n8n에서 MongoDB를 사용하려면 MongoDB 노드를 사용하세요:

1. n8n 웹 인터페이스에 접속
2. 새 워크플로우 생성
3. MongoDB 노드 추가
4. 연결 설정:
   - **Host**: mongodb
   - **Port**: 27017
   - **Database**: n8n
   - **Username**: admin
   - **Password**: password123

## 환경 변수 설정

`.env` 파일에서 다음 변수들을 설정할 수 있습니다. **.env 파일이 없어도 기본값으로 실행됩니다.**

### 기본값 목록

- `N8N_HOST`: n8n 호스트 (기본: localhost)
- `N8N_PORT`: n8n 포트 (기본: 5678)
- `N8N_PROTOCOL`: 프로토콜 (기본: http)
- `GENERIC_TIMEZONE`: 시간대 (기본: Asia/Seoul)
- `TZ`: 시스템 시간대 (기본: Asia/Seoul)
- `MONGO_INITDB_ROOT_USERNAME`: MongoDB 루트 사용자명 (기본: admin)
- `MONGO_INITDB_ROOT_PASSWORD`: MongoDB 루트 비밀번호 (기본: password123)
- `MONGO_INITDB_DATABASE`: 초기 데이터베이스명 (기본: n8n)

### 사용 예시

```bash
# .env 파일 없이 바로 실행 (모든 기본값 사용)
docker-compose up -d

# 또는 .env 파일로 커스터마이징
echo "N8N_PORT=8080" > .env
echo "MONGO_INITDB_ROOT_PASSWORD=mypassword" >> .env
docker-compose up -d
```

## 중지하기

```bash
# 서비스 중지
docker compose down

# 볼륨까지 삭제 (데이터 손실 주의!)
docker compose down -v
```

## 고급 기능

### 헬스체크
- **MongoDB**: `mongosh`를 사용한 연결 테스트
- **n8n**: HTTP 헬스체크 엔드포인트 사용
- **의존성 관리**: n8n은 MongoDB가 완전히 준비된 후에 시작됩니다

### MongoDB 초기화
- `mongo-init/01-init-n8n-db.js` 스크립트가 자동으로 실행됩니다
- n8n 전용 데이터베이스와 컬렉션이 자동 생성됩니다
- 테스트 데이터가 포함되어 즉시 사용 가능합니다

## 볼륨

- `n8n_data`: n8n 설정 및 워크플로우 데이터
- `mongodb_data`: MongoDB 데이터
- `mongodb_config`: MongoDB 설정

## 네트워크

모든 서비스는 `n8n-network`라는 브리지 네트워크에서 실행되며, 서로 통신할 수 있습니다.
