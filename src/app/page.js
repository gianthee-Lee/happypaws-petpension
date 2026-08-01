"use client";
import Link from "next/link";
import styles from "./page.module.css";
import { usePensionData } from '@/utils/usePensionData';
import FadeInUp from '@/components/FadeInUp';
import { PawPrint, Fence, ShowerHead, ShieldCheck, Star } from 'lucide-react';

export default function Home() {
  const { data, isLoaded } = usePensionData();

  if (!isLoaded) return <div style={{ minHeight: '100vh', backgroundColor: 'var(--bg-color)' }}></div>;

  return (
    <div>
      {/* Hero */}
      <section className={styles.hero} style={{ backgroundImage: `url(${data.home.heroImage})` }}>
        <div className={styles.heroOverlay}>
          <div className="container">
            <h1 className="fade-in">{data.home.heroTitle1}<br /><span className={styles.highlight}>{data.home.heroTitle2}</span></h1>
            <p className="fade-in" style={{ animationDelay: '0.2s' }}>
              {data.home.heroSubtitle}
            </p>
            <div className={`${styles.heroButtons} fade-in`} style={{ animationDelay: '0.4s' }}>
              <Link href="/rooms" className="btn-primary">숙소 둘러보기</Link>
              <Link href="/reservation" className={`btn-outline ${styles.heroButtonOutline}`}>예약문의</Link>
            </div>
          </div>
        </div>
      </section>

      {/* About */}
      <section className={styles.aboutSection}>
        <div className="container">
          <div className={styles.aboutGrid}>
            <FadeInUp>
              <div className={styles.aboutImage}>
                <img src={data.about.image} alt="해피포즈 펫펜션 전경" />
              </div>
            </FadeInUp>
            <FadeInUp delay={0.15}>
              <div className={styles.aboutText}>
                <span className="section-tag">About Us</span>
                <h2>{data.about.title}</h2>
                <p>{data.about.desc1}</p>
                <p>{data.about.desc2}</p>
              </div>
            </FadeInUp>
          </div>
        </div>
      </section>

      {/* Rooms preview */}
      <section className={styles.roomsSection}>
        <div className="container">
          <FadeInUp>
            <span className="section-tag">Stays</span>
            <h2 className="section-title">숙소 <span>안내</span></h2>
            <p className="section-desc">취향에 맞는 세 가지 타입의 숙소를 준비했습니다.</p>
          </FadeInUp>
          <div className={styles.roomGrid}>
            {data.rooms.map((room, idx) => (
              <FadeInUp key={room.id} delay={idx * 0.1}>
                <Link href={`/rooms/${room.id}`} className={styles.roomCard} style={{ display: 'block' }}>
                  <div className={styles.roomImageWrap}>
                    <img src={room.images[0]} alt={room.name} />
                  </div>
                  <div className={styles.roomBody}>
                    <h3>{room.name}</h3>
                    <p>{room.desc}</p>
                    <div className={styles.roomPrice}>{room.price}</div>
                    <span className="btn-outline" style={{ width: '100%', textAlign: 'center', padding: '10px', fontSize: '0.95rem' }}>자세히 보기</span>
                  </div>
                </Link>
              </FadeInUp>
            ))}
          </div>
        </div>
      </section>

      {/* Why HAPPYPAWS */}
      <section className="section">
        <div className="container">
          <FadeInUp>
            <span className="section-tag">Why Us</span>
            <h2 className="section-title">왜 <span>해피포즈펜션</span>인가요?</h2>
          </FadeInUp>
          <div className={styles.featuresGrid}>
            <FadeInUp delay={0.1}>
              <div className={styles.featureCard}>
                <div className={styles.featureIcon}><Fence size={40} strokeWidth={1.5} /></div>
                <h3>목줄 없는 프라이빗 마당</h3>
                <p>객실마다 딸린 전용 울타리 마당에서 자유롭게</p>
              </div>
            </FadeInUp>
            <FadeInUp delay={0.2}>
              <div className={styles.featureCard}>
                <div className={styles.featureIcon}><PawPrint size={40} strokeWidth={1.5} /></div>
                <h3>전 객실 반려견 동반 무료</h3>
                <p>추가 요금 없이 대형견까지 동반 가능</p>
              </div>
            </FadeInUp>
            <FadeInUp delay={0.3}>
              <div className={styles.featureCard}>
                <div className={styles.featureIcon}><ShowerHead size={40} strokeWidth={1.5} /></div>
                <h3>반려견 전용 목욕시설</h3>
                <p>온수 지원되는 애견 전용 샤워부스 완비</p>
              </div>
            </FadeInUp>
            <FadeInUp delay={0.4}>
              <div className={styles.featureCard}>
                <div className={styles.featureIcon}><ShieldCheck size={40} strokeWidth={1.5} /></div>
                <h3>안전 이중 펜스</h3>
                <p>탈출 방지 이중 안전 펜스와 CCTV 상시 운영</p>
              </div>
            </FadeInUp>
          </div>
        </div>
      </section>

      {/* Reviews */}
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <FadeInUp>
            <span className="section-tag">Reviews</span>
            <h2 className="section-title">먼저 다녀간 <span>분들의 후기</span></h2>
          </FadeInUp>
          <div className={styles.reviewGrid}>
            {data.reviews.map((r, idx) => (
              <FadeInUp key={r.id} delay={idx * 0.1}>
                <div className={styles.reviewCard}>
                  <div className={styles.reviewStars}>
                    {Array.from({ length: r.rating }).map((_, i) => (
                      <Star key={i} size={16} fill="currentColor" strokeWidth={0} />
                    ))}
                  </div>
                  <p className={styles.reviewText}>&ldquo;{r.text}&rdquo;</p>
                  <div className={styles.reviewName}>{r.name}</div>
                </div>
              </FadeInUp>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <FadeInUp>
            <div className={styles.ctaBanner}>
              <div>
                <h2>지금 바로 예약 문의하세요</h2>
                <p>{data.reservation.checkin}</p>
              </div>
              <Link href="/reservation" className={styles.ctaBtn}>예약 문의하기</Link>
            </div>
          </FadeInUp>
        </div>
      </section>
    </div>
  );
}
