import React, { useState } from "react";
import { StyledHeader } from "./Header.styles.js";
import Icon from "./common/Icon.jsx";
import { useMinuteClock } from "../hooks/useMinuteClock.js";
import { siteHref, siteNavigation } from "../data/siteNavigation.js";

const logoUrl = "./images/mangocar-logo.webp";

const timeZones = [
  { label: "KST", value: "Asia/Seoul" },
  { label: "UTC", value: "UTC" },
].map((zone) => ({
  ...zone,
  day: new Intl.DateTimeFormat("en-US", {
    timeZone: zone.value,
    month: "short",
    day: "numeric",
  }),
  time: new Intl.DateTimeFormat("en-GB", {
    timeZone: zone.value,
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }),
}));

function ClockControl() {
  const now = useMinuteClock();
  const [zoneIndex, setZoneIndex] = useState(0);
  const zone = timeZones[zoneIndex];
  const formatted = `${zone.day.format(now)}, ${zone.time.format(now)}`;

  return (
    <button
      type="button"
      onClick={() =>
        setZoneIndex((current) => (current + 1) % timeZones.length)
      }
      aria-label={`현재 시간 ${formatted} ${zone.label}, 시간대 전환`}
    >
      {formatted} ({zone.label})<span aria-hidden="true">⇆</span>
    </button>
  );
}

function NavigationItems({ items, depth = 0 }) {
  return items.map((item) => (
    <li key={item.label}>
      {item.children ? (
        <details>
          <summary>
            {item.label} <Icon name="chevron-down" size={14} />
          </summary>
          <ul
            className={
              depth === 0 ? "site-header__dropdown" : "site-header__sub-links"
            }
          >
            <NavigationItems items={item.children} depth={depth + 1} />
          </ul>
        </details>
      ) : (
        <a href={siteHref(item.path)}>{item.label}</a>
      )}
    </li>
  ));
}

function SiteHeader({
  onOpenShipping,
  shipmentHref,
  onChangeDistanceUnit,
  languages = [],
}) {
  const [distanceUnit, setDistanceUnit] = useState("km");

  function toggleDistanceUnit() {
    const nextUnit = distanceUnit === "km" ? "mi" : "km";
    setDistanceUnit(nextUnit);
    onChangeDistanceUnit?.(nextUnit);
  }

  const shipmentLabel = (
    <>
      <Icon name="ship" size={20} />
      운송일정
    </>
  );

  return (
    <>
      <StyledHeader className="site-header">
        <div className="site-header__inner site-header__top">
          <a href={siteHref()} className="site-header__logo">
            <img src={logoUrl} alt="MangoCar 홈" width="145" height="28" />
          </a>

          <div className="site-header__utilities">
            <ClockControl />

            <button type="button" onClick={toggleDistanceUnit}>
              주행거리: {distanceUnit}
              <span aria-hidden="true">⇆</span>
            </button>

            {languages.length > 0 ? (
              <details className="site-header__language">
                <summary>
                  한국어 <Icon name="chevron-down" size={14} />
                </summary>
                <ul className="site-header__dropdown">
                  {languages.map(({ label, href }) => (
                    <li key={href}>
                      <a href={href}>{label}</a>
                    </li>
                  ))}
                </ul>
              </details>
            ) : (
              <span>한국어</span>
            )}

            <a href={siteHref("/sign-up")}>회원가입</a>
            <a href={siteHref("/sign-in")}>로그인</a>
          </div>
        </div>
        <nav className="site-header__navigation" aria-label="주 메뉴">
          <div className="site-header__inner site-header__nav-row">
            <details className="site-header__menu">
              <summary className="site-header__menu-toggle">
                메뉴 <Icon name="chevron-down" size={14} />
              </summary>

              <ul className="site-header__links">
                <NavigationItems items={siteNavigation} />
              </ul>
            </details>

            {onOpenShipping ? (
              <button
                type="button"
                className="site-header__shipment"
                onClick={onOpenShipping}
              >
                {shipmentLabel}
              </button>
            ) : shipmentHref ? (
              <a className="site-header__shipment" href={shipmentHref}>
                {shipmentLabel}
              </a>
            ) : (
              <button type="button" className="site-header__shipment" disabled>
                {shipmentLabel}
              </button>
            )}
          </div>
        </nav>
      </StyledHeader>
    </>
  );
}

export default React.memo(SiteHeader);
