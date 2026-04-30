import Swal from 'sweetalert2';

export const swal = {
  // Confirm Alert - Yes/No
  confirm: async (options = {}) => {
    const {
      title = 'Are you sure?',
      text = '',
      icon = 'warning',
      confirmText = 'Yes',
      cancelText = 'Cancel',
      dangerMode = false,
    } = options;

    return await Swal.fire({
      title,
      text,
      icon,
      showCancelButton: true,
      confirmButtonColor: dangerMode ? '#dc2626' : '#4f46e5',
      cancelButtonColor: '#6b7280',
      confirmButtonText: confirmText,
      cancelButtonText: cancelText,
      reverseButtons: true,
    });
  },

  // Delete Confirmation
  confirmDelete: async (itemName = 'item') => {
    return await Swal.fire({
      title: 'Delete Confirmation',
      html: `Are you sure you want to delete <strong>${itemName}</strong>? This action cannot be undone.`,
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#dc2626',
      cancelButtonColor: '#6b7280',
      confirmButtonText: 'Yes, Delete',
      cancelButtonText: 'Cancel',
      reverseButtons: true,
    });
  },

  // Success Alert
  success: async (options = {}) => {
    const {
      title = 'Success!',
      text = '',
      confirmText = 'OK',
    } = options;

    return await Swal.fire({
      title,
      text,
      icon: 'success',
      confirmButtonColor: '#4f46e5',
      confirmButtonText: confirmText,
    });
  },

  // Error Alert
  error: async (options = {}) => {
    const {
      title = 'Error!',
      text = '',
      confirmText = 'OK',
    } = options;

    return await Swal.fire({
      title,
      text,
      icon: 'error',
      confirmButtonColor: '#dc2626',
      confirmButtonText: confirmText,
    });
  },

  // Warning Alert
  warning: async (options = {}) => {
    const {
      title = 'Warning!',
      text = '',
      confirmText = 'OK',
    } = options;

    return await Swal.fire({
      title,
      text,
      icon: 'warning',
      confirmButtonColor: '#f59e0b',
      confirmButtonText: confirmText,
    });
  },

  // Info Alert
  info: async (options = {}) => {
    const {
      title = 'Info',
      text = '',
      confirmText = 'OK',
    } = options;

    return await Swal.fire({
      title,
      text,
      icon: 'info',
      confirmButtonColor: '#4f46e5',
      confirmButtonText: confirmText,
    });
  },

  // Loading/Processing Alert
  loading: (title = 'Processing...', text = '') => {
    Swal.fire({
      title,
      text,
      icon: 'info',
      allowOutsideClick: false,
      allowEscapeKey: false,
      didOpen: () => {
        Swal.showLoading();
      },
    });
  },

  // Close Alert
  close: () => {
    Swal.close();
  },

  // Input Alert
  input: async (options = {}) => {
    const {
      title = 'Input',
      text = '',
      inputPlaceholder = '',
      confirmText = 'Submit',
    } = options;

    return await Swal.fire({
      title,
      text,
      input: 'text',
      inputPlaceholder,
      showCancelButton: true,
      confirmButtonColor: '#4f46e5',
      cancelButtonColor: '#6b7280',
      confirmButtonText: confirmText,
      cancelButtonText: 'Cancel',
    });
  },

  // Dropdown/Select Alert
  select: async (options = {}) => {
    const {
      title = 'Select',
      items = [],
      confirmText = 'Submit',
    } = options;

    const htmlContent = `
      <select id="swal-select" class="form-select">
        <option value="">-- Select an option --</option>
        ${items.map((item) => `<option value="${item.value}">${item.label}</option>`).join('')}
      </select>
    `;

    const result = await Swal.fire({
      title,
      html: htmlContent,
      showCancelButton: true,
      confirmButtonColor: '#4f46e5',
      cancelButtonColor: '#6b7280',
      confirmButtonText: confirmText,
      didOpen: () => {
        document.querySelector('#swal-select').focus();
      },
    });

    if (result.isConfirmed) {
      const selectedValue = document.querySelector('#swal-select').value;
      return { ...result, value: selectedValue };
    }

    return result;
  },

  // Toast notification (quick notification)
  toast: (options = {}) => {
    const {
      title = 'Notification',
      icon = 'success',
      position = 'top-end',
      timer = 3000,
    } = options;

    return Swal.fire({
      title,
      icon,
      toast: true,
      position,
      showConfirmButton: false,
      timer,
      timerProgressBar: true,
    });
  },
};

export default swal;
