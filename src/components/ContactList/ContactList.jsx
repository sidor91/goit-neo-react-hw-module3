import Contact from '../Contact/Contact';
import styles from './ContactList.module.css';

const ContactList = ({ contacts, onDeleteContact }) => (
  <div className={styles.list}>
    {contacts.map((contact) => (
      <Contact
        key={contact.id}
        {...contact}
        onDelete={onDeleteContact}
      />
    ))}
  </div>
);

export default ContactList;