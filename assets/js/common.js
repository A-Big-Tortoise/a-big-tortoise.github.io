$(document).ready(function () {
  // add toggle functionality to abstract, award and bibtex buttons
  function closeAll(entry, except) {
    entry.find(".abstract.hidden.open, .award.hidden.open, .bibtex.hidden.open, .video-block.open").not(except).removeClass("open");
  }
  $("a.abstract").click(function () {
    var entry = $(this).parent().parent();
    var target = entry.find(".abstract.hidden.text-block");
    closeAll(entry, target);
    target.toggleClass("open");
  });
  $("a.video-btn").click(function () {
    var entry = $(this).parent().parent();
    var target = entry.find(".video-block");
    closeAll(entry, target);
    target.toggleClass("open");
  });
  $("a.award").click(function () {
    var entry = $(this).parent().parent();
    var target = entry.find(".award.hidden");
    closeAll(entry, target);
    target.toggleClass("open");
  });
  $("a.bibtex").click(function () {
    var entry = $(this).parent().parent();
    var target = entry.find(".bibtex.hidden");
    closeAll(entry, target);
    target.toggleClass("open");
  });
  $("a").removeClass("waves-effect waves-light");

  // bootstrap-toc
  if ($("#toc-sidebar").length) {
    // remove related publications years from the TOC
    $(".publications h2").each(function () {
      $(this).attr("data-toc-skip", "");
    });
    var navSelector = "#toc-sidebar";
    var $myNav = $(navSelector);
    Toc.init($myNav);
    $("body").scrollspy({
      target: navSelector,
      offset: 100,
    });
  }

  // add css to jupyter notebooks
  const cssLink = document.createElement("link");
  cssLink.href = "../css/jupyter.css";
  cssLink.rel = "stylesheet";
  cssLink.type = "text/css";

  let jupyterTheme = determineComputedTheme();

  $(".jupyter-notebook-iframe-container iframe").each(function () {
    $(this).contents().find("head").append(cssLink);

    if (jupyterTheme == "dark") {
      $(this).bind("load", function () {
        $(this).contents().find("body").attr({
          "data-jp-theme-light": "false",
          "data-jp-theme-name": "JupyterLab Dark",
        });
      });
    }
  });

  // trigger popovers
  $('[data-toggle="popover"]').popover({
    trigger: "hover",
  });
});
