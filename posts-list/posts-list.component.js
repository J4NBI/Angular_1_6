function PostsListController(mainSvc) {
  var vm = this;
  mainSvc.getData().then(function (response) {
    vm.posts = response.data;
  });
}

app.component("postsList", {
  templateUrl: "posts-list/posts-list.html",
  controller: PostsListController,
  controllerAs: "vm",
});
