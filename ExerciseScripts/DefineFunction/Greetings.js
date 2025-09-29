/**
 * 模块标识符‌："HelloModule/Toto"，表示模块的路径/名称
 * 依赖数组‌：[]，表示该模块不依赖其他外部模块
 * 好处：代码复用
 */
define("DefineFunction/greetings",[],function() {
	var greetings = {
        hello: "Greetings！！！",
    };
	return greetings;
});