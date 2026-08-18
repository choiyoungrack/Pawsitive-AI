# Pawsitive AI - Python Flask & MySQL Backend Architecture

## 1. 개요 (Overview)
본 백엔드는 **Python Flask** 프레임워크와 **MySQL (SQLAlchemy ORM)**을 기반으로 설계되었으며, 대고객 서비스 및 **백오피스(관리자/수의사 전용 시스템)** 기능을 완벽하게 지원합니다.

---

## 2. 디렉토리 구조 (Directory Structure)

```
backend/
├── app.py              # Flask Application Factory 및 엔트리포인트
├── config.py           # 환경별 DB/비밀키 설정 (MySQL URI, Gemini API Key)
├── requirements.txt    # Python 의존성 패키지 목록
├── schema.sql          # MySQL DDL (테이블 생성 및 인덱스/외래키 스크립트)
├── seed.py             # 초기 시드 데이터 적재 스크립트
├── models/             # SQLAlchemy ORM 모델
│   ├── __init__.py
│   ├── user.py         # 회원 및 관리자/수의사 권한 (RBAC)
│   ├── pet.py          # 반려견 프로필
│   ├── scan.py         # AI 비전 건강 스캔 & 수의사 판독
│   ├── health.py       # 일일 케어/건강 기록
│   ├── supply.py       # 소모품 재고 & AI 소진 수식(D-day)
│   ├── consultation.py # 수의사 1:1 상담 및 병원 예약
│   └── audit.py        # 백오피스 관리자 작업 감사 로그
└── routes/             # Flask Blueprints (API 라우트)
    ├── __init__.py
    ├── auth.py         # /api/auth
    ├── pet.py          # /api/pets
    ├── scan.py         # /api/scans
    ├── health.py       # /api/health-logs
    ├── supply.py       # /api/supplies
    └── admin.py        # /api/admin (백오피스 전용 API)
```

---

## 3. MySQL 데이터베이스 설정 방법 (Setup Guide)

### 3.1 MySQL 데이터베이스 생성 및 스키마 적용
```bash
# MySQL 접속 후 스키마 실행
mysql -u root -p < backend/schema.sql
```

### 3.2 환경 변수 (.env) 설정
```env
MYSQL_HOST=localhost
MYSQL_PORT=3306
MYSQL_USER=pawsitive_user
MYSQL_PASSWORD=pawsitive_password
MYSQL_DATABASE=pawsitive_db
DATABASE_URL=mysql+pymysql://pawsitive_user:pawsitive_password@localhost:3306/pawsitive_db
GEMINI_API_KEY=your_gemini_api_key
```

### 3.3 Python 가상환경 및 서버 실행
```bash
cd backend
python3 -m venv venv
source venv/bin/activate
pip install -r requirements.txt

# 초기 시드 데이터 적재
python seed.py

# Flask 서버 구동 (포트 5000)
python app.py
```

---

## 4. 주요 API 엔드포인트 목록

### 🏥 백오피스 관리자/수의사 API (`/api/admin`)
| Method | Endpoint | 설명 |
|---|---|---|
| `GET` | `/api/admin/overview` | 백오피스 종합 KPI 지표 (전체 반려견, 이상 스캔 수, 상담 대기 건 등) |
| `GET` | `/api/admin/scans` | 전체 AI 진단 스캔 목록 조회 및 필터링 |
| `PUT` | `/api/admin/scans/<id>/review` | 수의사 전문 판독 소견 등록 및 검토 완료 처리 |
| `GET` | `/api/admin/consultations` | 1:1 수의사 온라인 상담 및 병원 예약 목록 |
| `PUT` | `/api/admin/consultations/<id>` | 상담 답변 작성, 상태 변경(COMPLETED 등) 및 예약 확정 |
| `GET` | `/api/admin/pets` | 전체 등록 반려견 및 보호자 정보 조회 |
| `GET` | `/api/admin/audit-logs` | 관리자 작업 보안 감사 로그 조회 |

### 🐶 일반 대고객 API
| Method | Endpoint | 설명 |
|---|---|---|
| `POST` | `/api/auth/login` | 로그인 및 사용자 토큰 발급 |
| `GET/POST` | `/api/pets` | 반려견 정보 조회 및 신규 등록 |
| `GET/POST` | `/api/scans` | AI 비전 스캔 사진 업로드 및 진단 |
| `GET/POST` | `/api/health-logs` | 일일 식사, 산책, 투약 기록 조회 및 등록 |
| `GET/POST` | `/api/supplies` | 소모품 잔여량 D-day 예측 및 재고 소진/보충 |
