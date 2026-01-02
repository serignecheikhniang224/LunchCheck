(function () {
'use strict';

angular.module('LunchCheck', [])
.controller('LunchCheckController', LunchCheckController);

LunchCheckController.$inject = ['$scope'];

function LunchCheckController($scope) {
  $scope.lunchMenu = "";
  $scope.message = "";

  $scope.checkLunch = function() {
    if ($scope.lunchMenu.trim() === "") {
      $scope.message = "Please enter data first";
      return;
    }
    var items = $scope.lunchMenu.split(',');
    var validItems = items.filter(function(item) {
      return item.trim() !== "";
    });
    if (validItems.length <= 3) {
      $scope.message = "Enjoy!";
    } else {
      $scope.message = "Too much!";
    }
  };
}

})();