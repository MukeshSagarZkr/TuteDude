import React from 'react';
import styles from './ProfileCard.module.css';

const ProfileCard = () => {
  return (
    <div className={styles.profileCard}>
      <div className={styles.cardHeader}>
        <img src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D" alt="Profile" />
      </div>

        <div className={styles.cardBody}>
            <h2 className={styles.name}>Alex Johnson</h2>
            <p className={styles.title}>Frontend Developer</p>

            <div className={styles.stats}>
                <div className={styles.stat}>
                    <span className={styles.statNumber}>1.2k</span>
                    <span className={styles.statLabel}>Followers</span>
                </div>

                <div className={styles.stat}>
                    <span className={styles.statNumber}>892</span>
                    <span className={styles.statLabel}>Following</span>
                </div>

                <div className={styles.stat}>
                    <span className={styles.statNumber}>147</span>
                    <span className={styles.statLabel}>Projects</span>
                </div>
            </div>

            <p className={styles.bio}>
                Passionate about creating beautiful, user-friendly web experiences.
                Love working with React, TypeScript and modern technologies.
            </p>

            <div className={styles.actions}>
                <button className={styles.primaryButton}>Follow</button>
                <button className={styles.secondaryButton}>Message</button>
            </div>
        </div>
    </div>
  )
}

export default ProfileCard;