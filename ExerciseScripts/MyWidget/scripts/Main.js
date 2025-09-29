/**
 * 通过 AMD（Asynchronous Module Definition，如 RequireJS）异步加载模块 HelloModule/Toto
 * 依赖项‌：HelloModule/Toto 模块，路径指向一个名为 Toto 的模块文件
 * 回调函数‌：模块加载完成后，将模块对象传递给 totoModule 参数
 */
/** 
function executeWidgetCode() {
	require(["DefineFunction/HelloWorld"], function(foo) {
		var myWidget = {
            onLoadWidget: function() {
                widget.body.innerHTML = "<p>Hello, World !</p>" + "<br/>" + foo.fctHello("My Name: ") + widget.getPreference("UserName").value;
            }
        };
        widget.addEvent("onLoad", myWidget.onLoadWidget);
    });
}
*/
function executeWidgetCode() {
	require(["module1","module2"], function(module1, module2) {
		var myWidget = {
            onLoadWidget: function() {
                widget.body.innerHTML = module1.moduleHello1(widget.getPreference("UserName1").value) + "<br/>" + module2.moduleHello2(widget.getPreference("UserName2").value);
            }
        };
        widget.addEvent("onLoad", myWidget.onLoadWidget);
    });
}