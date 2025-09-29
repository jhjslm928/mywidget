/**
 * 通过 AMD（Asynchronous Module Definition，如 RequireJS）异步加载模块 HelloModule/Toto
 * 依赖项‌：HelloModule/Toto 模块，路径指向一个名为 Toto 的模块文件
 * 回调函数‌：模块加载完成后，将模块对象传递给 totoModule 参数
 */
function executeWidgetCode() {
	require(["HelloModule/Toto"], function(totoModule) {
		var myWidget = {
            onLoadWidget: function() {
                widget.body.innerHTML = "<p>Hello, World !</p>" + "<br/>" + totoModule.fctHello("My Name: ") + widget.getPreference("UserName").value;
            }
        };
        widget.addEvent("onLoad", myWidget.onLoadWidget);
    });
}
