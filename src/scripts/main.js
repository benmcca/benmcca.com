const setupNavigation = () => {
  const checkbox = document.querySelector("#hamburgerCheckbox");
  const menuLinks = document.querySelectorAll(".navItem, .logo");
  const sectionLinks = document.querySelectorAll(".navItem");
  const sections = document.querySelectorAll("main section[id]");

  let isManualScroll = false;
  let manualScrollTimer;
  let lockedScrollY = 0;
  let isPageScrollLocked = false;

  const isCompactNav = () => window.innerWidth <= 1024;

  const lockPageScroll = () => {
    if (isPageScrollLocked || !isCompactNav()) return;

    lockedScrollY = window.scrollY;
    isPageScrollLocked = true;
    document.documentElement.classList.add("menu-open");
    document.body.classList.add("menu-open");
    document.body.style.top = `-${lockedScrollY}px`;
  };

  const unlockPageScroll = () => {
    if (!isPageScrollLocked) return;

    isPageScrollLocked = false;
    document.documentElement.classList.remove("menu-open");
    document.body.classList.remove("menu-open");
    document.body.style.top = "";
    window.scrollTo(0, lockedScrollY);
    updateActiveLink();
  };

  const syncMenuScrollLock = () => {
    if (checkbox?.checked && isCompactNav()) {
      lockPageScroll();
    } else {
      unlockPageScroll();
    }
  };

  const getNavbarOffset = () =>
    isCompactNav()
      ? 60
      : (document.querySelector(".menubar")?.offsetHeight ?? 0);

  const getSectionScrollGap = (sectionId) => {
    if (sectionId === "home" || sectionId === "contact") return 0;
    return (
      Number.parseFloat(
        getComputedStyle(document.documentElement).getPropertyValue(
          "--section-scroll-gap",
        ),
      ) || 0
    );
  };

  const getOffset = (sectionId) =>
    getNavbarOffset() + getSectionScrollGap(sectionId);

  const setActiveLink = (activeLink) => {
    sectionLinks.forEach((link) => {
      const isActive = link === activeLink;
      link.classList.toggle("is-active", isActive);
      if (isActive) {
        link.setAttribute("aria-current", "location");
      } else {
        link.removeAttribute("aria-current");
      }
    });
  };

  const updateActiveLink = () => {
    if (isManualScroll || isPageScrollLocked) return; // don't fight click-scroll or a locked menu

    const currentPosition =
      window.scrollY + getNavbarOffset() + getSectionScrollGap() + 1;
    let activeSection = sections[0];

    if (
      window.innerHeight + window.scrollY >=
      document.documentElement.scrollHeight - 1
    ) {
      activeSection = sections[sections.length - 1];
    } else {
      sections.forEach((section) => {
        if (section.offsetTop <= currentPosition) activeSection = section;
      });
    }

    const matchingLink = Array.from(sectionLinks).find(
      (link) => link.getAttribute("href") === `#${activeSection.id}`,
    );
    setActiveLink(matchingLink ?? null);
  };

  menuLinks.forEach((link) => {
    link.addEventListener("click", (event) => {
      const target = document.querySelector(link.getAttribute("href"));
      if (!target) return;

      event.preventDefault();

      if (checkbox) checkbox.checked = false;
      unlockPageScroll();

      const offset = getOffset(target.id);
      const destination = Math.max(0, target.offsetTop - offset);

      // Lock the active link immediately so scroll events don't override it
      if (sectionLinks.length && Array.from(sectionLinks).includes(link)) {
        setActiveLink(link);
      }

      isManualScroll = true;
      clearTimeout(manualScrollTimer);

      window.scrollTo({
        top: destination,
        behavior: "smooth",
      });

      const release = () => {
        isManualScroll = false;
        updateActiveLink();
      };

      if ("onscrollend" in window) {
        window.addEventListener("scroll", () => {}, { once: true }); // noop, keeps intent clear
        window.addEventListener(
          "scrollend",
          () => {
            release();
          },
          { once: true },
        );
      } else {
        // Fallback for browsers without `scrollend`: poll until we're within
        // a couple pixels of the destination, then release the lock.
        const poll = () => {
          if (Math.abs(window.scrollY - destination) <= 2) {
            release();
          } else {
            manualScrollTimer = setTimeout(poll, 50);
          }
        };
        manualScrollTimer = setTimeout(poll, 50);
      }
    });
  });

  checkbox?.addEventListener("change", syncMenuScrollLock);

  window.addEventListener("scroll", updateActiveLink, { passive: true });
  window.addEventListener("resize", () => {
    if (!isCompactNav() && checkbox?.checked) {
      checkbox.checked = false;
    }
    syncMenuScrollLock();
    updateActiveLink();
  });
  updateActiveLink();
};

const setupAboutImage = () => {
  const picture = document.querySelector(".about-picture");
  if (!picture) return;

  const defaultImage = picture.dataset.defaultImage;
  let resetTimer;

  const setImage = (src, rotation) => {
    const syncDimensions = () => {
      picture.width = picture.naturalWidth;
      picture.height = picture.naturalHeight;
    };

    picture.addEventListener("load", syncDimensions, { once: true });
    picture.src = src;
    if (picture.complete) syncDimensions();
    picture.style.transform = `rotate(${rotation})`;
  };

  document.querySelectorAll("[data-about-image]").forEach((keyword) => {
    const showImage = () => {
      clearTimeout(resetTimer);
      setImage(keyword.dataset.aboutImage, keyword.dataset.rotation);
    };

    const resetImage = () => {
      clearTimeout(resetTimer);
      resetTimer = setTimeout(() => {
        setImage(defaultImage, "-2deg");
      }, 200);
    };

    keyword.addEventListener("mouseenter", showImage);
    keyword.addEventListener("mouseleave", resetImage);
    keyword.addEventListener("focus", showImage);
    keyword.addEventListener("blur", resetImage);
    keyword.addEventListener("click", showImage);
  });
};

const setupPressAnimations = () => {
  document.querySelectorAll(".helloImage, .menubar img").forEach((image) => {
    image.addEventListener("click", () => {
      image.style.transform = "scale(0.95)";
      setTimeout(() => {
        image.style.transform = image.classList.contains("logo")
          ? "scale(1.25)"
          : "";
      }, 100);
    });
  });
};

const balancedProjectColumns = (count, maxColumns) => {
  const max = Math.min(Math.max(maxColumns, 1), count);
  let columns = max;

  while (columns > 1) {
    const lastRow = count % columns || columns;
    const narrower = columns - 1;
    if (narrower <= maxColumns / 2) break;

    const narrowerLastRow = count % narrower || narrower;
    const emptierLastRow = narrower - narrowerLastRow < columns - lastRow;
    if (lastRow * 2 <= columns && emptierLastRow) {
      columns = narrower;
      continue;
    }
    break;
  }

  return columns;
};

const balanceProjectRows = () => {
  const container = document.querySelector(".projects-container");
  if (!container) return;

  const count = container.childElementCount;
  const available = container.parentElement?.clientWidth ?? 0;
  if (!count || !available) return;

  const styles = getComputedStyle(container);
  const gap = parseFloat(styles.getPropertyValue("--project-gap")) || 16;
  const minCard = parseFloat(styles.getPropertyValue("--project-card-min")) || 300;
  const minWide =
    parseFloat(styles.getPropertyValue("--project-card-min-wide")) || 340;
  const maxCard = parseFloat(styles.getPropertyValue("--project-card-max")) || 680;
  const widthFor = (columns) => (available - (columns - 1) * gap) / columns;
  const minFor = (columns) => (columns >= 3 ? minWide : minCard);

  let fitting = 1;
  while (fitting < count && widthFor(fitting + 1) >= minFor(fitting + 1)) {
    fitting += 1;
  }

  let needed = 1;
  while (needed < count) {
    const roomForAnother =
      widthFor(needed) > maxCard && widthFor(needed + 1) >= minFor(needed + 1);
    if (!roomForAnother) break;
    needed += 1;
  }

  const columns = fitting === count && needed < count ? needed : fitting;

  container.style.setProperty(
    "--project-columns",
    String(balancedProjectColumns(count, columns)),
  );
};

const setupArrowGif = () => {
  const arrow = document.querySelector("#arrowGif");
  const gifSrc = arrow?.dataset.gifSrc;
  if (!arrow || !gifSrc) return;

  window.setTimeout(() => {
    arrow.src = gifSrc;
  }, 500);
};

setupNavigation();
setupAboutImage();
setupPressAnimations();
setupArrowGif();
balanceProjectRows();
window.addEventListener("resize", balanceProjectRows);
