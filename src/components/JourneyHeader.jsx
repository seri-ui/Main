import React from "react";
import { chapters } from "../data/chapters.js";
import {
  Header,
  Wordmark,
  BrandMark,
  MenuToggle,
  MenuIcon,
  MenuPanel,
  PanelTitle,
  PanelButton,
} from "./JourneyHeader.styles.js";
import Icon from "./common/Icon.jsx";

export default function JourneyHeader({ open, setOpen, chapter, go }) {
  return (
    <>
      <Header>
        <Wordmark onClick={() => go(0)} aria-label="맨 처음으로">
          <BrandMark>
            <i />
            <i />
            <i />
          </BrandMark>
          <span>
            MANGO<span>CAR</span>
            <small>GLOBAL AUTO TRADE</small>
          </span>
        </Wordmark>
        <MenuToggle
          $open={open}
          onClick={() => setOpen((value) => !value)}
          aria-expanded={open}
        >
          <span>{open ? "CLOSE" : "JOURNEY"}</span>
          <MenuIcon>
            <i />
            <i />
          </MenuIcon>
        </MenuToggle>
      </Header>
      {open && (
        <MenuPanel aria-label="여정 목록">
          <PanelTitle>EXPLORE THE JOURNEY</PanelTitle>
          {chapters.map((item, index) => (
            <PanelButton
              key={item.en}
              $selected={chapter === index}
              onClick={() => go(item.at)}
            >
              <span>{item.tag}</span>
              <span>{item.en}</span>
              <Icon name="right" size={18} />
            </PanelButton>
          ))}
        </MenuPanel>
      )}
    </>
  );
}
