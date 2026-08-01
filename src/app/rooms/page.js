"use client";
import Link from "next/link";
import styles from "./page.module.css";
import { usePensionData } from '@/utils/usePensionData';
import FadeInUp from '@/components/FadeInUp';

export default function Rooms() {
  const { data, isLoaded } = usePensionData();

  if (!isLoaded) return <div style={{ minHeight: '100vh' }}></div>;

  return (
    <div className="container">
      <section className={styles.pageHero}>
        <span className="section-tag">Rooms</span>
        <h1 className="section-title">객실 <span>안내</span></h1>
        <p className="section-desc">전 객실 전용 마당을 갖춘 세 가지 타입의 애견동반 객실을 준비했습니다.</p>
      </section>

      <div className={styles.roomList}>
        {data.rooms.map((room, idx) => (
          <FadeInUp key={room.id} delay={idx * 0.05}>
            <div className={styles.roomBlock}>
              <div className={styles.gallery}>
                <div className={styles.galleryMain}>
                  <img src={room.images[0]} alt={room.name} />
                </div>
                <div className={styles.gallerySide}>
                  <img src={room.images[1] || room.images[0]} alt={room.name} />
                  <img src={room.images[2] || room.images[0]} alt={room.name} />
                </div>
              </div>
              <div className={styles.detail}>
                <h3>{room.name}</h3>
                <p className="desc">{room.desc}</p>
                <div className={styles.metaRow}>
                  <div className={styles.metaItem}><span>인원</span>{room.capacity}</div>
                  <div className={styles.metaItem}><span>면적</span>{room.size}</div>
                  <div className={styles.metaItem}><span>기본제공</span>{room.pool}</div>
                </div>
                <div className={styles.price}>{room.price}</div>
                <div className={styles.btnRow}>
                  <Link href={`/rooms/${room.id}`} className="btn-outline" style={{ textAlign: 'center' }}>객실 자세히 보기</Link>
                  <Link href="/reservation" className="btn-primary" style={{ textAlign: 'center' }}>이 객실로 예약문의</Link>
                </div>
              </div>
            </div>
          </FadeInUp>
        ))}
      </div>
    </div>
  );
}
