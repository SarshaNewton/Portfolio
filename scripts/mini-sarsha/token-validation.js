const params = new URLSearchParams(window.location.search);
const token = params.get('id');

const restrictedAccess = document.getElementById('restricted-access');
const tokenContent = document.getElementById('token-content');
const fileStatuses = document.querySelectorAll('.token-locked');

if (!token) {
    restrictedAccess.style.display = 'flex';
    tokenContent.style.display = 'none';

    fileStatuses.forEach(status => {
        status.textContent = 'File Status: Token Locked';
    });

} else {
    restrictedAccess.style.display = 'none';
    tokenContent.style.display = 'flex';

    fileStatuses.forEach(status => {
        status.textContent = 'File Status: Token Unlocked';
    });

    // Full token: MS-001
    document.querySelectorAll('.token-id').forEach(element => {
        element.textContent = token;
    });

    // Unit number only: 001
    const strippedToken = token.replace(/^MS-/, '');

    document.querySelectorAll('.field-unit').forEach(element => {
        element.textContent = strippedToken;
    });
}