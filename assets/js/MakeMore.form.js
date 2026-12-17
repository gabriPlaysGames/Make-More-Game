$(document).ready(function() {
    function updateButtons() {
        const hasUsername = $('#user').val().trim() !== "";
        $('#loginButton').prop('disabled', !hasUsername);
        $('#resetButton').prop('disabled', !hasUsername);
        $('#user').removeClass("border-danger");
    }

    $('#user').on('input change', updateButtons);
    $('#formLogin').on('submit', function(event) {
        event.preventDefault();
        login();
    });
    updateButtons();
});
