import React, { useEffect } from "react";

const Cell = (props) => {
    const { number, clicked, onClick } = props;


    return (
        <div
            className={`cell ${clicked ? "clicked" : "un-clicked"}`}
            onClick={onClick}
        >
            {number}
        </div>
    );
};

export default Cell;
