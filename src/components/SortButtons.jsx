function SortButtons({ sortOder, onChangeSort }) {
  return (
    <div>
      <button
        type="button"
        onClick={() => onChangeSort("latest")}
        disabled={sortOder === "latest"}
      >
        최신순
      </button>
      <button
        type="button"
        onClick={() => onChangeSort("oldest")}
        disabled={sortOder === "oldest"}
      >
        오래된순
      </button>
      <button
        type="button"
        onClick={() => onChangeSort("alphabet")}
        disabled={sortOder === "alphabet"}
      >
        가나다순
      </button>
    </div>
  );
}

export default SortButtons;
