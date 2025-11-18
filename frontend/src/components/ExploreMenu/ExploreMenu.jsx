import React, { useRef } from "react";
import "./ExploreMenu.css";
import { menu_list } from "../../assets/assets";

/**
 * Category strip WITHOUT an "All" pill.
 * Clicking a category sets that filter. "View Menu" button resets it.
 * - Uniform circular thumbnails
 * - Clear selected state with orange ring
 * - Accessible (aria-selected + focus-visible)
 * - Added left and right scroll buttons for horizontal navigation
 */
const ExploreMenu = ({ category, setCategory }) => {
  const listRef = useRef(null);
  const onPick = (name) => setCategory(name);

  const scrollLeft = () => {
    if (listRef.current) {
      listRef.current.scrollBy({ left: -200, behavior: "smooth" });
    }
  };

  const scrollRight = () => {
    if (listRef.current) {
      listRef.current.scrollBy({ left: 200, behavior: "smooth" });
    }
  };

  return (
    <div className="explore-menu" id="explore-menu">
      <h1>Explore our menu</h1>
      <p className="explore-menu-text">
        Choose from a diverse menu featuring a delectable array of dishes. Our mission
        is to satisfy your cravings and elevate your dining experience.
      </p>

      <div className="explore-menu-list-container">
        <button
          className="scroll-button scroll-left"
          onClick={scrollLeft}
          aria-label="Scroll left"
          type="button"
        >
          <i className="fa fa-chevron-left"></i>
        </button>
        <div
          className="explore-menu-list"
          ref={listRef}
          role="listbox"
          aria-label="Food categories"
        >
          {menu_list.map((item) => {
            const isActive = String(category) === String(item.menu_name);
            const isAll = item.menu_name === "All";
            return (
              <button
                key={item.menu_name}
                type="button"
                className={`explore-menu-list-item ${isActive ? "active" : ""} ${isAll ? "all-item" : ""}`}
                onClick={() => onPick(item.menu_name)}
                role="option"
                aria-selected={isActive}
                tabIndex={0}
                title={item.menu_name}
              >
                {item.menu_image && <img src={item.menu_image} alt={item.menu_name} className="menu-image" />}
                <div className="explore-menu-item-name">{item.menu_name}</div>
              </button>
            );
          })}
        </div>
        <button
          className="scroll-button scroll-right"
          onClick={scrollRight}
          aria-label="Scroll right"
          type="button"
        >
          <i className="fa fa-chevron-right"></i>
        </button>
      </div>

      <hr />
    </div>
  );
};

export default ExploreMenu;
