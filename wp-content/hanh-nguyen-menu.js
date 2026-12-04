/*
 * Phun Xăm Hạnh Nguyễn – menu mobile (hamburger) đơn giản.
 * Bản export Elementor gốc bị lỗi JS ("Class extends value undefined") và thiếu
 * widget-nav-menu.min.css nên nút menu không mở được. Script này thay thế:
 * bấm nút ☰ để mở/đóng, Esc để đóng, chọn mục menu sẽ tự đóng.
 * Lắng nghe ở pha capture và chặn lan truyền để không bị bật/tắt hai lần
 * nếu sau này handler của Elementor hoạt động trở lại.
 */
(function () {
	'use strict';

	function widgetOf(el) { return el && el.closest('.elementor-widget-nav-menu'); }

	function setOpen(widget, open) {
		var toggle = widget.querySelector('.elementor-menu-toggle');
		var dropdown = widget.querySelector('.elementor-nav-menu--dropdown');
		widget.classList.toggle('hn-menu-open', open);
		if (toggle) {
			toggle.classList.toggle('elementor-active', open);
			toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
			toggle.setAttribute('aria-label', open ? 'Đóng menu' : 'Mở menu');
		}
		if (dropdown) {
			dropdown.setAttribute('aria-hidden', open ? 'false' : 'true');
			Array.prototype.forEach.call(dropdown.querySelectorAll('a'), function (a) {
				if (open) { a.removeAttribute('tabindex'); } else { a.setAttribute('tabindex', '-1'); }
			});
		}
	}

	document.addEventListener('click', function (e) {
		var toggle = e.target.closest && e.target.closest('.elementor-menu-toggle');
		if (toggle) {
			e.preventDefault();
			e.stopPropagation();
			var w = widgetOf(toggle);
			if (w) { setOpen(w, !w.classList.contains('hn-menu-open')); }
			return;
		}
		var link = e.target.closest && e.target.closest('.elementor-nav-menu--dropdown a');
		if (link) { var lw = widgetOf(link); if (lw) { setOpen(lw, false); } }
	}, true);

	document.addEventListener('keydown', function (e) {
		if (e.key === 'Enter' || e.key === ' ') {
			var t = e.target.closest && e.target.closest('.elementor-menu-toggle');
			if (t) { e.preventDefault(); t.click(); }
		}
		if (e.key === 'Escape') {
			Array.prototype.forEach.call(document.querySelectorAll('.hn-menu-open'), function (w) {
				setOpen(w, false);
				var t = w.querySelector('.elementor-menu-toggle'); if (t) { t.focus(); }
			});
		}
	});

	window.addEventListener('resize', function () {
		if (window.innerWidth > 1024) {
			Array.prototype.forEach.call(document.querySelectorAll('.hn-menu-open'), function (w) { setOpen(w, false); });
		}
	});
}());
