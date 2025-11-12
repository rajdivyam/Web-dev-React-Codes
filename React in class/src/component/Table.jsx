import React from "react";

const Table = (props) => {
  let { num } = props;
  let table = [];
  function addTable() {
    let i = 0;
    while (i < 200000000) {
      i++;
    }
    for (let i = 1; i <= 10; i++) {
      table[i - 1] = num * i;
    }
  }
  addTable();
  console.log(table);
  return (
    <div className="d-flex flex-column justify-content-center">
      {table.map((val, i) => {
        return (
          <p
            className="fw-bold"
            style={{
              backgroundColor: "lightblue",
              margin: "5px",
              padding: "5px",
              borderRadius: "10px",
              textAlign: "center",
              display: "inline-block",
            }}
          >
            {num} x {i + 1} = {val}
          </p>
        );
      })}
    </div>
  );
};

export default React.memo(Table);
