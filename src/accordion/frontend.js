document.addEventListener("DOMContentLoaded", function(event) {
  var containerNode = document.querySelector(".eb-accordion-container");
  var accordionNodes = document.querySelectorAll(".eb-accordion-wrapper");
  var titleNodes = document.querySelectorAll(".eb-accordion-title-wrapper");
  var contentNodes = document.querySelectorAll(".eb-accordion-content-wrapper");
  var hide = "eb-accordion-hidden";

  // Return if it's not accordion
  if (!containerNode) {
    return;
  }

  function hideContents() {
    for (var i = 0; i < contentNodes.length; i++) {
      contentNodes[i].classList.add(hide);
    }
  }

  function hideAccordionContents() {
    for (var i = 0; i < contentNodes.length; i++) {
      contentNodes[i].classList.add(hide);
      contentNodes[i].style.height = "0px";
    }
  }

  function changeIcon(clickedTab) {
    // Replace hide icon with expanded or vice versa
    var iconNode = clickedTab.querySelector(".eb-accordion-icon");
    var hasHideIcon = iconNode.classList.contains(tabIconClass);

    if (hasHideIcon) {
      iconNode.classList.replace(tabIconClass, expandedIconClass);
    } else {
      iconNode.classList.replace(expandedIconClass, tabIconClass);
    }
  }

  function changeAllExpandIcons() {
    var iconNodes = document.querySelectorAll(".eb-accordion-icon");

    // Replace expand icon with tab icon
    for (var i = 0; i < iconNodes.length; i++) {
      if (iconNodes[i].classList.contains(expandedIconClass)) {
        iconNodes[i].classList.replace(expandedIconClass, tabIconClass);
      }
    }
  }

  // Get all data attributes
  var accordionType = containerNode.getAttribute("data-accordion-type");
  var transitionFunction = containerNode.getAttribute(
    "data-transition-function",
  );
  var duration = containerNode.getAttribute("data-transition-duration");
  var tabIcon = containerNode.getAttribute("data-tab-icon");
  var expandedIcon = containerNode.getAttribute("data-expanded-icon");
  var hoverColor = containerNode.getAttribute("data-hover-color");
  var defaultColor = containerNode.getAttribute("data-original-color");
  var activeColor = containerNode.getAttribute("data-active-color");
  var backgroundImageURL = containerNode.getAttribute(
    "data-background-image-url",
  );

  var tabIconClass = `fa-${tabIcon}`;
  var expandedIconClass = `fa-${expandedIcon}`;

  // Set accordion background image
  if (backgroundImageURL) {
    containerNode.style.backgroundImage = `url(${backgroundImageURL})`;
  }

  // Hide all accordion content by default
  hideContents();

  // Add data-height, transition timing function, height css attribute to all content
  for (var i = 0; i < contentNodes.length; i++) {
    contentNodes[i].style.transitionTimingFunction = transitionFunction;
    contentNodes[i].dataset.height = contentNodes[i].clientHeight + "px";
    contentNodes[i].style.height = "0px";
  }

  // Take action based on accordion type
  accordionType === "toggle" ? setToggleAction() : setAccordionAction();

  // Toggle action here
  function setToggleAction() {
    for (var i = 0; i < titleNodes.length; i++) {
      var selectedTab = titleNodes[i];

      (function(selectedTab) {
        selectedTab.addEventListener("click", onToggleTabClick);
        selectedTab.addEventListener("mouseover", onMouseOver);
        selectedTab.addEventListener("mouseleave", onMouseLeave);
      })(selectedTab);
    }
  }

  function onToggleTabClick() {
    var clickedTab = this;
    var contentNode = clickedTab.nextElementSibling;
    var contentHeight = contentNode.getAttribute("data-height");
    var alreadyOpen = !contentNode.classList.contains(hide);

    // Meke content height 0 if it's open
    alreadyOpen
      ? (contentNode.style.height = "0px")
      : (contentNode.style.height = contentHeight);

    contentNode.classList.toggle(hide);

    // Change tab icon
    changeIcon(clickedTab);

    // Toggle tab color
    // Convert background color from rgba to hex as
    // JS backgroundColor method only accepts rgb value
    var backgroundColor = rgbToHex(this.style.backgroundColor);

    activeColor = !activeColor ? defaultColor : activeColor;

    this.style.backgroundColor =
      backgroundColor === activeColor ? defaultColor : activeColor;
  }

  function onMouseOver() {
    if (!hoverColor) {
      hoverColor = defaultColor;
    }
    this.style.background = hoverColor;
  }

  function onMouseLeave() {
    // Change tab color based on content hide / open
    var contentNode = this.nextElementSibling;
    var alreadyOpen = !contentNode.classList.contains(hide);

    if (alreadyOpen) {
      this.style.backgroundColor = !activeColor ? defaultColor : activeColor;
    } else {
      this.style.backgroundColor = defaultColor;
    }
  }

  // Accordion action here
  function setAccordionAction() {
    for (var i = 0; i < titleNodes.length; i++) {
      var selectedTab = titleNodes[i];

      (function(selectedTab) {
        selectedTab.addEventListener("click", onAccordionTabClick);
        selectedTab.addEventListener("mouseover", onMouseOver);
        selectedTab.addEventListener("mouseleave", onAccordionMouseLeave);
      })(selectedTab);
    }
  }

  function onAccordionTabClick() {
    var clickedTab = this;
    var contentNode = this.nextElementSibling;
    var contentHeight = contentNode.getAttribute("data-height");
    var alreadyOpen = !contentNode.classList.contains(hide);

    // Hide all contents, change expand icon to tab icon then
    // toggle clicked accordion
    // If accordion was already open, hide it
    hideAccordionContents();
    changeAllExpandIcons();

    contentNode.classList.toggle(hide);

    if (alreadyOpen) {
      // Hide content and change icon
      contentNode.classList.add(hide);
      contentNode.style.height = "0px";
      changeIcon(clickedTab);
    } else {
      contentNode.style.height = contentHeight;
    }

    //Change tab icon
    changeIcon(clickedTab);
  }

  function onAccordionMouseLeave() {
    for (var i = 0; i < titleNodes.length; i++) {
      var contentNode = titleNodes[i].nextElementSibling;
      var alreadyOpen = !contentNode.classList.contains(hide);
      var activeColor = activeColor ? activeColor : defaultColor;

      if (alreadyOpen) {
        titleNodes[i].style.backgroundColor = activeColor;
      } else {
        titleNodes[i].style.backgroundColor = defaultColor;
      }
    }
  }
});

function rgbToHex(color) {
  if (color.charAt(0) == "r") {
    color = color
      .replace("rgb(", "")
      .replace(")", "")
      .split(",");
    var r = parseInt(color[0], 10).toString(16);
    var g = parseInt(color[1], 10).toString(16);
    var b = parseInt(color[2], 10).toString(16);
    r = r.length == 1 ? "0" + r : r;
    g = g.length == 1 ? "0" + g : g;
    b = b.length == 1 ? "0" + b : b;
    var hexColor = "#" + r + g + b;
    return hexColor;
  }
}
