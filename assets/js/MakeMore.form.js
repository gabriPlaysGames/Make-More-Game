$(document).ready(function() {
    function updateStartButton() {
        $('#startButton').prop('disabled', $('#user').val().trim() === "");
        $('#user').removeClass("border-danger");
    }

    $('#user').on('input change', updateStartButton);
    $('#formLogin').on('submit', function(event) {
        event.preventDefault();
        startGame();
    });
    renderLogin();
    updateStartButton();
});
