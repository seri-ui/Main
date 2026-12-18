import React, { useEffect, useState } from "react";
import { StyledHeader } from "./Header.styles.js";

const logoUrl = "./images/mangocar-logo.webp";
const SITE_BASE = "https://stage.mangoworldcar.com";

const timeZones = [
  { label: "KST", value: "Asia/Seoul" },
  { label: "UTC", value: "UTC" },
];

const dateFormatter = new Intl.DateTimeFormat("en-US", {
  timeZone: "Asia/Seoul",
  month: "short",
  day: "numeric",
});

function formatTime(date, timeZone) {
  const options = {
    timeZone,
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  };
  const time = new Intl.DateTimeFormat("en-GB", options).format(date);
  const day =
    timeZone === "Asia/Seoul"
      ? dateFormatter.format(date)
      : new Intl.DateTimeFormat("en-US", {
          timeZone,
          month: "short",
          day: "numeric",
        }).format(date);

  return `${day}, ${time}`;
}

function Chevron() {
  return (
    <svg viewBox="0 0 24 24" width="14" height="14" aria-hidden="true">
      <path
        d="m6 9 6 6 6-6"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function ShipIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      width="20"
      height="20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M3 21c1.5 0 2.5-.5 3-1.5.5 1 1.5 1.5 3 1.5s2.5-.5 3-1.5c.5 1 1.5 1.5 3 1.5s2.5-.5 3-1.5c.5 1 1.5 1.5 3 1.5" />
      <path d="m5 19-2-5 9-4 9 4-2 5M6 12.5V8a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v4.5M10 6V3h4v3" />
    </svg>
  );
}

export default function SiteHeader({
  onOpenShipping,
  shipmentHref,
  onChangeDistanceUnit,
  languages = [],
}) {
  const [now, setNow] = useState(() => new Date());
  const [zoneIndex, setZoneIndex] = useState(0);
  const [distanceUnit, setDistanceUnit] = useState("km");
  const zone = timeZones[zoneIndex];

  useEffect(() => {
    const timer = window.setInterval(() => setNow(new Date()), 1000);
    return () => window.clearInterval(timer);
  }, []);

  function toggleDistanceUnit() {
    const nextUnit = distanceUnit === "km" ? "mi" : "km";
    setDistanceUnit(nextUnit);
    onChangeDistanceUnit?.(nextUnit);
  }

  const shipmentLabel = (
    <>
      <ShipIcon />
      운송일정
    </>
  );

  return (
    <>
      <StyledHeader className="site-header">
        <div className="site-header__inner site-header__top">
          <a href={SITE_BASE + "/ko"} className="site-header__logo">
            <img src={logoUrl} alt="MangoCar 홈" width="145" height="28" />
          </a>

          <div className="site-header__utilities">
            <button
              type="button"
              onClick={() =>
                setZoneIndex((current) => (current + 1) % timeZones.length)
              }
              aria-label={`현재 시간 ${formatTime(now, zone.value)} ${zone.label}, 시간대 전환`}
            >
              {formatTime(now, zone.value)} ({zone.label})
              <span aria-hidden="true">⇆</span>
            </button>

            <button type="button" onClick={toggleDistanceUnit}>
              주행거리: {distanceUnit}
              <span aria-hidden="true">⇆</span>
            </button>

            {languages.length > 0 ? (
              <details className="site-header__language">
                <summary>
                  한국어 <Chevron />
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

            <a href={SITE_BASE + "/ko/sign-up"}>회원가입</a>
            <a href={SITE_BASE + "/ko/sign-in"}>로그인</a>
          </div>
        </div>
        <nav className="site-header__navigation" aria-label="주 메뉴">
          <div className="site-header__inner site-header__nav-row">
            <details className="site-header__menu">
              <summary className="site-header__menu-toggle">
                메뉴 <Chevron />
              </summary>

              <ul className="site-header__links">
                <li>
                  <a href={SITE_BASE + "/ko/car-normal-search-list"}>차량검색</a>
                </li>
                <li>
                  <a href={SITE_BASE + "/ko/sell-car"}>내차 팔기</a>
                </li>
                <li>
                  <a href={SITE_BASE + "/ko/encar-showroom"}>엔카 제휴관</a>
                </li>
                <li>
                  <details>
                    <summary>
                      망고카 소개 <Chevron />
                    </summary>
                    <ul className="site-header__dropdown">
                      <li>
                        <a href={SITE_BASE + "/ko/service-info"}>회사소개</a>
                      </li>
                      <li>
                        <a href={SITE_BASE + "/ko/team-mangocar"}>직원소개</a>
                      </li>
                      <li>
                        <details>
                          <summary>
                            서비스 소개 <Chevron />
                          </summary>
                          <ul className="site-header__sub-links">
                            <li>
                              <a href={SITE_BASE + "/ko/mango-package"}>망고패키지</a>
                            </li>
                            <li>
                              <a href={SITE_BASE + "/ko/mit-info"}>MIT</a>
                            </li>
                          </ul>
                        </details>
                      </li>
                    </ul>
                  </details>
                </li>
                <li>
                  <details>
                    <summary>
                      커뮤니티 <Chevron />
                    </summary>
                    <ul className="site-header__dropdown">
                      <li>
                        <a href={SITE_BASE + "/ko/magazine"}>망고카 매거진</a>
                      </li>
                      <li>
                        <a href={SITE_BASE + "/ko/faq"}>FAQ</a>
                      </li>
                    </ul>
                  </details>
                </li>
                <li>
                  <a href={SITE_BASE + "/ko/sales-history"}>Sales history</a>
                </li>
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
