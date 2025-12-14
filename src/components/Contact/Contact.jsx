import styles from './Contact.module.css';

const Contact = ({ id, name, number, onDelete }) => (
  <div className={styles.contactItem}>
    <div className={styles.contactInfo}>
      <div className={styles.infoRow}>
        <span className={styles.icon}>👤</span>
        <span className={styles.text}>{name}</span>
      </div>
      <div className={styles.infoRow}>
        <span className={styles.icon}>📞</span>
        <span className={styles.text}>{number}</span>
      </div>
    </div>
    <button className={styles.deleteButton} onClick={() => onDelete(id)}>
      Delete
    </button>
  </div>
);

export default Contact;