/*
 * Phun Xăm Hạnh Nguyễn – thanh trượt so sánh ảnh TRƯỚC / SAU
 * JS thuần, không thư viện. Dùng Pointer Events (chuột, ngón tay, bút),
 * chạm vào đâu nhảy tới đó; CSS đặt touch-action: pan-y nên vuốt dọc vẫn cuộn trang.
 * Bàn phím: ←/→ (Shift = bước lớn), Home/End, PageUp/PageDown.
 * Cấu trúc HTML: xem wp-content/uploads/truoc-sau/README.md
 */
(function () {
	'use strict';

	function clamp(v) { return Math.max(0, Math.min(100, v)); }

	function initCompare(root) {
		var handle = root.querySelector('.hn-ba-handle');
		if (!handle || root.dataset.hnReady) { return; }
		root.dataset.hnReady = '1';
		var pos = clamp(parseFloat(root.getAttribute('data-start')) || 50);
		var dragging = false;

		function set(p) {
			pos = clamp(p);
			root.style.setProperty('--hn-pos', pos + '%');
			var v = Math.round(pos);
			handle.setAttribute('aria-valuenow', String(v));
			handle.setAttribute('aria-valuetext', 'Hiện ' + v + '% ảnh trước, ' + (100 - v) + '% ảnh sau');
		}

		function fromEvent(e) {
			var r = root.getBoundingClientRect();
			return r.width ? ((e.clientX - r.left) / r.width) * 100 : pos;
		}

		root.addEventListener('pointerdown', function (e) {
			if (e.pointerType === 'mouse' && e.button !== 0) { return; }
			dragging = true;
			root.classList.add('is-dragging');
			if (root.setPointerCapture) { try { root.setPointerCapture(e.pointerId); } catch (err) { /* ignore */ } }
			set(fromEvent(e));
			if (e.pointerType === 'mouse') { e.preventDefault(); handle.focus({ preventScroll: true }); }
		});
		root.addEventListener('pointermove', function (e) {
			if (dragging) { set(fromEvent(e)); }
		});
		function end() { dragging = false; root.classList.remove('is-dragging'); }
		root.addEventListener('pointerup', end);
		root.addEventListener('pointercancel', end);   // trình duyệt chuyển sang cuộn dọc
		root.addEventListener('lostpointercapture', end);

		handle.addEventListener('keydown', function (e) {
			var step = e.shiftKey ? 10 : 2;
			switch (e.key) {
				case 'ArrowLeft': case 'ArrowDown': set(pos - step); break;
				case 'ArrowRight': case 'ArrowUp': set(pos + step); break;
				case 'PageDown': set(pos - 10); break;
				case 'PageUp': set(pos + 10); break;
				case 'Home': set(0); break;
				case 'End': set(100); break;
				default: return;
			}
			e.preventDefault();
		});

		set(pos);
	}

	function initTabs(list) {
		var tabs = Array.prototype.slice.call(list.querySelectorAll('[role="tab"]'));
		function select(tab, focus) {
			tabs.forEach(function (t) {
				var on = t === tab;
				t.setAttribute('aria-selected', on ? 'true' : 'false');
				t.tabIndex = on ? 0 : -1;
				var panel = document.getElementById(t.getAttribute('aria-controls'));
				if (panel) { panel.hidden = !on; }
			});
			if (focus) { tab.focus(); }
		}
		tabs.forEach(function (tab, i) {
			tab.addEventListener('click', function () { select(tab, false); });
			tab.addEventListener('keydown', function (e) {
				var n = null;
				if (e.key === 'ArrowRight') { n = tabs[(i + 1) % tabs.length]; }
				else if (e.key === 'ArrowLeft') { n = tabs[(i - 1 + tabs.length) % tabs.length]; }
				else if (e.key === 'Home') { n = tabs[0]; }
				else if (e.key === 'End') { n = tabs[tabs.length - 1]; }
				if (n) { e.preventDefault(); select(n, true); }
			});
		});
		var current = tabs.filter(function (t) { return t.getAttribute('aria-selected') === 'true'; })[0] || tabs[0];
		if (current) { select(current, false); }
	}

	function init() {
		Array.prototype.forEach.call(document.querySelectorAll('.hn-ba-compare'), initCompare);
		Array.prototype.forEach.call(document.querySelectorAll('.hn-ba-tabs'), initTabs);
	}

	if (document.readyState === 'loading') { document.addEventListener('DOMContentLoaded', init); } else { init(); }
}());
