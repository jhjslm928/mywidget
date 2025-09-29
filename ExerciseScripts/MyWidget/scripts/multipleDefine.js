define("module1",[],function() {
	var toto1 = {
        moduleHello1: function(name) {
            return "Hello, " + name + " from module1";
        }
    };
	return toto1;
});

define("module2",[],function() {
	var toto2 = {
        moduleHello2: function(name) {
            return "Hello, " + name + " from module2";
        }
    };
	return toto2;
});