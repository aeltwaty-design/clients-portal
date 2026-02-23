/**
 * Plum Client Portal - Main JavaScript
 */

// ============================================
// INITIALIZATION
// ============================================

document.addEventListener('DOMContentLoaded', function() {
  initSidebar();
  initDropdowns();
  initModals();
  initTabs();
  initTooltips();
  initAnimations();
});

// ============================================
// SIDEBAR
// ============================================

function initSidebar() {
  const sidebar = document.querySelector('.client-sidebar');
  const toggleBtn = document.querySelector('[data-toggle-sidebar]');
  
  if (toggleBtn) {
    toggleBtn.addEventListener('click', () => {
      sidebar.classList.toggle('collapsed');
      document.body.classList.toggle('sidebar-collapsed');
    });
  }
  
  // Mobile sidebar toggle
  const mobileToggle = document.querySelector('[data-mobile-sidebar]');
  if (mobileToggle) {
    mobileToggle.addEventListener('click', () => {
      sidebar.classList.toggle('active');
    });
  }
  
  // Close sidebar on outside click (mobile)
  document.addEventListener('click', (e) => {
    if (window.innerWidth <= 1024) {
      if (!sidebar.contains(e.target) && !e.target.closest('[data-mobile-sidebar]')) {
        sidebar.classList.remove('active');
      }
    }
  });
}

// ============================================
// DROPDOWNS
// ============================================

function initDropdowns() {
  const dropdowns = document.querySelectorAll('.dropdown');
  
  dropdowns.forEach(dropdown => {
    const trigger = dropdown.querySelector('[data-dropdown-trigger]');
    
    if (trigger) {
      trigger.addEventListener('click', (e) => {
        e.stopPropagation();
        
        // Close other dropdowns
        dropdowns.forEach(d => {
          if (d !== dropdown) d.classList.remove('active');
        });
        
        dropdown.classList.toggle('active');
      });
    }
  });
  
  // Close dropdowns on outside click
  document.addEventListener('click', () => {
    dropdowns.forEach(d => d.classList.remove('active'));
  });
  
  // Close on escape
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      dropdowns.forEach(d => d.classList.remove('active'));
    }
  });
}

// ============================================
// MODALS
// ============================================

function initModals() {
  // Open modal triggers
  document.querySelectorAll('[data-modal]').forEach(trigger => {
    trigger.addEventListener('click', () => {
      const modalId = trigger.dataset.modal;
      openModal(modalId);
    });
  });
  
  // Close modal triggers
  document.querySelectorAll('[data-modal-close]').forEach(closeBtn => {
    closeBtn.addEventListener('click', () => {
      const modal = closeBtn.closest('.modal-backdrop');
      closeModal(modal);
    });
  });
  
  // Close on backdrop click
  document.querySelectorAll('.modal-backdrop').forEach(backdrop => {
    backdrop.addEventListener('click', (e) => {
      if (e.target === backdrop) {
        closeModal(backdrop);
      }
    });
  });
  
  // Close on escape
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      const activeModal = document.querySelector('.modal-backdrop.active');
      if (activeModal) closeModal(activeModal);
    }
  });
}

function openModal(modalId) {
  const modal = document.getElementById(modalId);
  if (modal) {
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
  }
}

function closeModal(modal) {
  if (modal) {
    modal.classList.remove('active');
    document.body.style.overflow = '';
  }
}

// ============================================
// TABS
// ============================================

function initTabs() {
  const tabGroups = document.querySelectorAll('[data-tabs]');
  
  tabGroups.forEach(group => {
    const tabs = group.querySelectorAll('.tab, .tab-pill');
    const contents = document.querySelectorAll(`[data-tab-content="${group.dataset.tabs}"]`);
    
    tabs.forEach(tab => {
      tab.addEventListener('click', () => {
        const targetId = tab.dataset.tab;
        
        // Update active tab
        tabs.forEach(t => t.classList.remove('active'));
        tab.classList.add('active');
        
        // Update active content
        contents.forEach(content => {
          content.classList.remove('active');
          if (content.dataset.tabPanel === targetId) {
            content.classList.add('active');
          }
        });
      });
    });
  });
}

// ============================================
// TOOLTIPS
// ============================================

function initTooltips() {
  const tooltipTriggers = document.querySelectorAll('[data-tooltip]');
  
  tooltipTriggers.forEach(trigger => {
    const tooltipText = trigger.dataset.tooltip;
    
    trigger.addEventListener('mouseenter', () => {
      const tooltip = document.createElement('div');
      tooltip.className = 'tooltip';
      tooltip.textContent = tooltipText;
      document.body.appendChild(tooltip);
      
      const rect = trigger.getBoundingClientRect();
      tooltip.style.left = `${rect.left + rect.width / 2}px`;
      tooltip.style.top = `${rect.top - 8}px`;
      tooltip.style.transform = 'translate(-50%, -100%)';
      
      trigger._tooltip = tooltip;
    });
    
    trigger.addEventListener('mouseleave', () => {
      if (trigger._tooltip) {
        trigger._tooltip.remove();
        trigger._tooltip = null;
      }
    });
  });
}

// ============================================
// ANIMATIONS
// ============================================

function initAnimations() {
  // Intersection observer for scroll animations
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('animate-visible');
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  });
  
  document.querySelectorAll('[data-animate-on-scroll]').forEach(el => {
    observer.observe(el);
  });
}

// ============================================
// FORM UTILITIES
// ============================================

function validateEmail(email) {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(email);
}

function formatCurrency(amount, currency = 'SAR') {
  return `${currency} ${amount.toLocaleString('en-US', { minimumFractionDigits: 2 })}`;
}

function formatNumber(num) {
  if (num >= 1000000) {
    return (num / 1000000).toFixed(1) + 'M';
  }
  if (num >= 1000) {
    return (num / 1000).toFixed(1) + 'K';
  }
  return num.toString();
}

// ============================================
// TABLE UTILITIES
// ============================================

function initTableSelection() {
  const selectAllCheckbox = document.querySelector('[data-select-all]');
  const rowCheckboxes = document.querySelectorAll('[data-select-row]');
  
  if (selectAllCheckbox) {
    selectAllCheckbox.addEventListener('change', () => {
      rowCheckboxes.forEach(checkbox => {
        checkbox.checked = selectAllCheckbox.checked;
      });
      updateBulkActions();
    });
  }
  
  rowCheckboxes.forEach(checkbox => {
    checkbox.addEventListener('change', () => {
      updateSelectAll();
      updateBulkActions();
    });
  });
}

function updateSelectAll() {
  const selectAllCheckbox = document.querySelector('[data-select-all]');
  const rowCheckboxes = document.querySelectorAll('[data-select-row]');
  
  if (selectAllCheckbox) {
    const allChecked = Array.from(rowCheckboxes).every(c => c.checked);
    const someChecked = Array.from(rowCheckboxes).some(c => c.checked);
    
    selectAllCheckbox.checked = allChecked;
    selectAllCheckbox.indeterminate = someChecked && !allChecked;
  }
}

function updateBulkActions() {
  const bulkActions = document.querySelector('[data-bulk-actions]');
  const selectedCount = document.querySelectorAll('[data-select-row]:checked').length;
  
  if (bulkActions) {
    if (selectedCount > 0) {
      bulkActions.classList.remove('hidden');
      const countEl = bulkActions.querySelector('[data-selected-count]');
      if (countEl) countEl.textContent = selectedCount;
    } else {
      bulkActions.classList.add('hidden');
    }
  }
}

// ============================================
// FILE UPLOAD
// ============================================

function initFileUpload() {
  const dropZones = document.querySelectorAll('[data-drop-zone]');
  
  dropZones.forEach(zone => {
    const input = zone.querySelector('input[type="file"]');
    
    zone.addEventListener('dragover', (e) => {
      e.preventDefault();
      zone.classList.add('drag-over');
    });
    
    zone.addEventListener('dragleave', () => {
      zone.classList.remove('drag-over');
    });
    
    zone.addEventListener('drop', (e) => {
      e.preventDefault();
      zone.classList.remove('drag-over');
      
      if (e.dataTransfer.files.length) {
        input.files = e.dataTransfer.files;
        handleFileSelect(input.files[0], zone);
      }
    });
    
    if (input) {
      input.addEventListener('change', () => {
        if (input.files.length) {
          handleFileSelect(input.files[0], zone);
        }
      });
    }
  });
}

function handleFileSelect(file, zone) {
  const preview = zone.querySelector('[data-file-preview]');
  const fileName = zone.querySelector('[data-file-name]');
  const fileSize = zone.querySelector('[data-file-size]');
  
  if (fileName) fileName.textContent = file.name;
  if (fileSize) fileSize.textContent = formatFileSize(file.size);
  if (preview) preview.classList.remove('hidden');
}

function formatFileSize(bytes) {
  if (bytes === 0) return '0 Bytes';
  const k = 1024;
  const sizes = ['Bytes', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
}

// ============================================
// NOTIFICATIONS
// ============================================

function showNotification(message, type = 'info') {
  const container = document.querySelector('[data-notification-container]') || createNotificationContainer();
  
  const notification = document.createElement('div');
  notification.className = `alert alert-${type} animate-slide-in-right`;
  notification.innerHTML = `
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
      ${getNotificationIcon(type)}
    </svg>
    <div class="alert-content">${message}</div>
    <button class="modal-close" onclick="this.parentElement.remove()">
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
        <line x1="18" y1="6" x2="6" y2="18"/>
        <line x1="6" y1="6" x2="18" y2="18"/>
      </svg>
    </button>
  `;
  
  container.appendChild(notification);
  
  // Auto remove after 5 seconds
  setTimeout(() => {
    notification.style.opacity = '0';
    setTimeout(() => notification.remove(), 300);
  }, 5000);
}

function createNotificationContainer() {
  const container = document.createElement('div');
  container.setAttribute('data-notification-container', '');
  container.style.cssText = 'position: fixed; top: 20px; right: 20px; z-index: 9999; display: flex; flex-direction: column; gap: 10px;';
  document.body.appendChild(container);
  return container;
}

function getNotificationIcon(type) {
  const icons = {
    success: '<polyline points="20 6 9 17 4 12"/>',
    danger: '<circle cx="12" cy="12" r="10"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/>',
    warning: '<path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/>',
    info: '<circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/>'
  };
  return icons[type] || icons.info;
}

// ============================================
// SEARCH
// ============================================

function initSearch() {
  const searchInput = document.querySelector('[data-search-input]');
  const searchResults = document.querySelector('[data-search-results]');
  
  if (searchInput && searchResults) {
    let debounceTimer;
    
    searchInput.addEventListener('input', () => {
      clearTimeout(debounceTimer);
      debounceTimer = setTimeout(() => {
        const query = searchInput.value.trim();
        if (query.length >= 2) {
          performSearch(query);
        } else {
          searchResults.classList.add('hidden');
        }
      }, 300);
    });
    
    // Close on outside click
    document.addEventListener('click', (e) => {
      if (!searchInput.contains(e.target) && !searchResults.contains(e.target)) {
        searchResults.classList.add('hidden');
      }
    });
  }
}

function performSearch(query) {
  // Placeholder for search implementation
  console.log('Searching for:', query);
}

// ============================================
// EXPORT UTILITIES
// ============================================

window.PlumClient = {
  openModal,
  closeModal,
  showNotification,
  formatCurrency,
  formatNumber,
  validateEmail
};

