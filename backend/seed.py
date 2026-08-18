from datetime import datetime, timedelta
from app import create_app
from models import db, User, PetProfile, AiVisionScan, HealthLog, Supply, VetConsultation, AdminAuditLog

def seed_database():
    app = create_app('development')
    with app.app_context():
        print("🌱 Seeding MySQL Database...")
        db.create_all()

        # 1. Admin & Vet & Guardian Users
        if not User.query.filter_by(email='admin@pawsitive.ai').first():
            admin = User(
                email='admin@pawsitive.ai',
                password_hash='pbkdf2:sha256:600000$admin_hash_sample',
                name='총괄 관리자',
                role='SUPER_ADMIN'
            )
            vet = User(
                email='vet.sarah@pawsitive.ai',
                password_hash='pbkdf2:sha256:600000$vet_hash_sample',
                name='Dr. Sarah Jenkins',
                role='VET'
            )
            guardian = User(
                email='guardian@pawsitive.ai',
                password_hash='pbkdf2:sha256:600000$user_hash_sample',
                name='김보호',
                role='USER'
            )
            db.session.add_all([admin, vet, guardian])
            db.session.commit()
            print("✓ Users seeded")

        # 2. Pet
        guardian = User.query.filter_by(email='guardian@pawsitive.ai').first()
        if guardian and not PetProfile.query.filter_by(name='버디 (Buddy)').first():
            pet = PetProfile(
                user_id=guardian.id,
                name='버디 (Buddy)',
                breed='골든 리트리버',
                age_years=3,
                gender='NEUTERED_MALE',
                weight_kg=32.40,
                target_weight_kg=31.00,
                avatar_url='https://images.unsplash.com/photo-1552053831-71594a27632d?w=300&auto=format&fit=crop&q=80'
            )
            db.session.add(pet)
            db.session.commit()
            print("✓ Pet profile seeded")

            # 3. Scans
            scan = AiVisionScan(
                pet_id=pet.id,
                body_part='SKIN',
                image_url='https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?w=500&auto=format&fit=crop&q=80',
                symptoms_note='배 부위 긁음 및 미세 홍반',
                severity='LOW',
                confidence_score=0.94,
                ai_summary='경미한 표재성 습진 및 피부 건조 소견. 염증 징후는 낮음.',
                suggested_action='미온수 목욕 및 약용 보습 스프레이 도포 권장',
                vet_reviewed=True
            )
            db.session.add(scan)

            # 4. Supplies
            s1 = Supply(
                pet_id=pet.id,
                category='FOOD',
                name='로얄캐닌 골든리트리버 어덜트 12kg',
                total_quantity=12.00,
                current_quantity=2.40,
                daily_consumption=0.40,
                unit='kg',
                price_krw=89000
            )
            s2 = Supply(
                pet_id=pet.id,
                category='PAD',
                name='대형견용 프리미엄 절약형 배변패드 50매',
                total_quantity=50.00,
                current_quantity=8.00,
                daily_consumption=2.00,
                unit='매',
                price_krw=23900
            )
            s1.calculate_depletion()
            s2.calculate_depletion()
            db.session.add_all([s1, s2])

            # 5. Consultation
            consult = VetConsultation(
                pet_id=pet.id,
                type='ONLINE_CONSULT',
                status='PENDING',
                symptoms_detail='최근 사료 섭취량이 줄고 물을 자주 마십니다. 당뇨나 신장 관련 검진이 필요한가요?'
            )
            db.session.add(consult)
            db.session.commit()
            print("✓ Supplies and consultations seeded")

        print("✨ Database seed completed!")

if __name__ == '__main__':
    seed_database()
