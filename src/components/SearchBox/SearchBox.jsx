import { useId } from "react";
import styles from './SearchBox.module.css';

const SearchBox = ({ value, onChange }) => {
  const searchId = useId();
  return (
    <div className={styles.container}>
      <label htmlFor={searchId} className={styles.label}>Find contacts by name</label>
      <input
        id={searchId}
        type="text"
        value={value}
        onChange={onChange}
        className={styles.input}
      />
    </div>
  );
};

export default SearchBox;