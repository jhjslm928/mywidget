function executeWidgetCode() {	
	require(['DS/DataDragAndDrop/DataDragAndDrop'], function(DataDragAndDrop) {
		var myWidget = {
			dataFull: [],
			displayData: function(arrData) {
					var tableHTML = "<table><thead><tr><th>First Name</th><th>Last Name</th><th>userId</th></tr></thead><tbody>";

					for (var i = 0; i < arrData.length; i++) {
						tableHTML =
							tableHTML + "<tr>"+arrData[i]+"</tr>";
					}

					tableHTML += "</tbody></table>";

					widget.body.innerHTML = tableHTML;
			},

			onLoad: function() {
				//定义放 敏感元素			
				var dropElement = widget.body;
				//code for drop functionality
				DataDragAndDrop.droppable(dropElement, {
					//放操作时，将拖拽元素数据放入展示数组，并调用数据展示方法
					drop: function(data){
						var arrayData=[];
						arrayData.push(data);
						myWidget.displayData(arrayData);
						widget.body.style="border:5px hidden;"
					},
					enter: function(){//进入目标
						console.log("Enter");
						widget.body.style="border:5px solid orange;"
					},
					leave: function(){//离开
						console.log("Leave");
						widget.body.style="border:5px solid red;"
						
					},
					over: function(){//悬挂
						console.log("Over");
						widget.body.style="border:5px solid orange;"
					} 
					
				});
			
				
					
			}   
		}; 			
		widget.addEvent('onLoad',  myWidget.onLoad);
	});
}