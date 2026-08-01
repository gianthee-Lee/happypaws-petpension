"use client";
import { useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import styles from "./page.module.css";
import { usePensionData } from "@/utils/usePensionData";
import FadeInUp from "@/components/FadeInUp";

export default function RoomDetail() {
  const { id } = useParams();
  const { data, isLoaded } = usePensionData();
  const [activeImg, setActiveImg] = useState(0);

  if (!isLoaded) return <div style={{ minHeight: "100vh" }}></div>;

  const room = data.rooms.find((r) => String(r.id) === String(id));

  if (!room) {
    return (
      <div className="container section" style={{ textAlign: "center" }}>
        <h1 className="section-title">객실을 찾을 수 없습니다</h1>
        <Link href="/rooms" className="btn-primary" style={{ marginTop: 20, display: "inline-block" }}>
          객실 목록으로 돌아가기
        </Link>
      </div>
    );
  }

  const images = room.images && room.images.length ? room.images : [room.image];

  return (
    <div className="container">
      <section className={styles.pageHero}>
        <Link href="/rooms" className={styles.backLink}>← 객실 목록</Link>
        <span className="section-tag">Rooms</span>
        <h1 className="section-title">{room.name}</h1>
      </section>

      <FadeInUp>
        <div className={styles.gallery}>
          <div className={styles.mainImg}>
            <img src={images[activeImg]} alt={room.name} />
          </div>
          <div className={styles.thumbRow}>
            {images.map((img, idx) => (
              <button
                key={idx}
                type="button"
                className={`${styles.thumb} ${activeImg === idx ? styles.thumbActive : ""}`}
                onClick={() => setActiveImg(idx)}
              >
                <img src={img} alt={`${room.name} ${idx + 1}`} />
              </button>
            ))}
          </div>
        </div>
      </FadeInUp>

      <div className={styles.wrap}>
        <FadeInUp delay={0.1}>
          <div className={styles.storyCard}>
            <h2>이 객실의 이야기</h2>
            <p>{room.story || room.desc}</p>

            <div className={styles.metaGrid}>
              <div className={styles.metaItem}>
                <span>인원</span>
                {room.capacity}
              </div>
              <div className={styles.metaItem}>
                <span>면적</span>
                {room.size}
              </div>
              <div className={styles.metaItem}>
                <span>기본제공</span>
                {room.pool}
              </div>
            </div>
          </div>
        </FadeInUp>

        <FadeInUp delay={0.2}>
          <div className={styles.bookCard}>
            <div className={styles.price}>{room.price}</div>
            <p className={styles.bookDesc}>{room.desc}</p>
            <Link href="/reservation" className="btn-primary" style={{ width: "100%", textAlign: "center" }}>
              이 객실로 예약문의
            </Link>
            <Link href="/rooms" className="btn-outline" style={{ width: "100%", textAlign: "center", marginTop: 12 }}>
              다른 객실 보기
            </Link>
          </div>
        </FadeInUp>
      </div>
    </div>
  );
}
