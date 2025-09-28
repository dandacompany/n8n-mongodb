// MongoDB 초기화 스크립트
// n8n 전용 데이터베이스 및 사용자 설정

// n8n 데이터베이스로 전환
db = db.getSiblingDB('n8n');

// n8n 전용 사용자 생성 (선택사항)
// db.createUser({
//   user: 'n8n_user',
//   password: 'n8n_password',
//   roles: [
//     { role: 'readWrite', db: 'n8n' }
//   ]
// });

// 초기 컬렉션 생성 (선택사항)
db.createCollection('workflows');
db.createCollection('executions');
db.createCollection('credentials');

// 테스트 데이터 삽입
db.workflows.insertOne({
  name: 'Test Workflow',
  active: false,
  createdAt: new Date(),
  updatedAt: new Date()
});

print('n8n 데이터베이스 초기화 완료');
