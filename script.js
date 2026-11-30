$(document).ready(function () {
// Display the current year in the footer.
$("#year").text(new Date().getFullYear());
// Small jQuery interaction: highlight the selected section when its nav link is clicked.
$("nav a").on("click", function () {
$("nav a").css("font-weight", "normal");
$(this).css("font-weight", "bold");
}); });
