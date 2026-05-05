var app = angular.module("firstAngularApp", []);

app.controller("mainCtrl", function (mainSvc) {
  var vm = this;
  this.name = "John Doe";
  this.fruits = ["Apple", "Banana", "Cherry"];

  this.alertMessage = function () {
    alert("Hello, " + this.name + "!");
  };
});

app.filter("makePlural", function () {
  return function (input) {
    return input + "s";
  };
});

app.service("mainSvc", function ($http) {
  this.getData = function () {
    return $http.get("https://jsonplaceholder.typicode.com/posts");
  };
});
