function executeWidgetCode() {
    require(["UWA/Drivers/jQuery", "DS/PlatformAPI/PlatformAPI", "DS/WAFData/WAFData", "DS/i3DXCompassServices/i3DXCompassServices"], function($, PlatformAPI, WAFData, i3DXCompassServices) {
        var myWidget = {
            dataFull: [
                { partNumber: "prd-69613083-00000010", partRevision: "A", partInfo: "零件1", isInPLM: "No" },
                { partNumber: "prd-69613083-00000010", partRevision: "B", partInfo: "零件2", isInPLM: "No" },
                { partNumber: "prd-69613083-00000009", partRevision: "A", partInfo: "零件3", isInPLM: "No" },
                { partNumber: "prd-69613083-00000009", partRevision: "B", partInfo: "零件4", isInPLM: "No" },
                { partNumber: "prd-69613083-90000008", partRevision: "AD", partInfo: "零件5", isInPLM: "No" },
                { partNumber: "P0000006", partRevision: "AA", partInfo: "零件6", isInPLM: "No" }
            ],

            topicName: "clickUserId",

            displayData: function(arrData) {

                var $wdgBody = $(widget.body);
                $wdgBody.empty();

                // 添加样式使容器自适应
                $wdgBody.css({
                    'width': '100%',
                    'height': '100%',
                    'overflow': 'hidden'
                });
                // 创建自适应大小的表格容器
                var $tableContainer = $('<div></div>');
                $tableContainer.css({
                    'width': '100%',
                    'height': '100%',
                    'overflow': 'auto'
                });
                

                var $table = $("<table id = 'data'></table>");
                // 设置表格为自适应宽度
                $table.css({
                    'width': '100%',
                    'border-collapse': 'collapse'
                });

                $table.append("<thead><tr><th>Part Number</th><th>Part Revision</th><th>Part Info</th><th>Is In PLM</th></tr></thead>");
                // 设置表头样式
                $table.find('thead th').css({
                    'padding': '8px',
                    'text-align': 'left',
                    'background-color': '#f2f2f2',
                    'border': '1px solid #ddd',
                    'white-space': 'nowrap'
                });

                var $tBody = $("<tbody></tbody>");

                for (var i = 0; i < arrData.length; i++) {
                    var $tr = $(
                        "<tr id='" +
                            arrData[i].partNumber + "&nbsp " + arrData[i].partRevision + "&nbsp "+ arrData[i].partInfo + "&nbsp "+ arrData[i].isInPLM +
                            "' rowSelected='false'>" + 
							"<td>" +
                            arrData[i].partNumber +
                            "</td><td>" +
                            arrData[i].partRevision +
                            "</td><td>" +
                            arrData[i].partInfo +
                            "</td><td>" +
                            arrData[i].isInPLM +
                            "</td></tr>"
                    );
                    // 设置表格行和单元格样式
                    $tr.css({
                        'cursor': 'pointer'
                    });
                    $tr.find('td').css({
                        'padding': '8px',
                        'border': '1px solid #ddd'
                    });
                    $tr.on("click", myWidget.clickOnRow);
                    $tBody.append($tr);
                }
                $table.append($tBody);
                $tableContainer.append($table);
                $wdgBody.append($tableContainer);
            },

            // 获取 3DSpace 服务 URL 并检查零件是否存在
            checkPartsInPLM: function() {
                i3DXCompassServices.getServiceUrl({
                    serviceName: '3DSpace', 
                    platformId: widget.getValue('x3dPlatformId'),
                    onComplete: function(serviceURL) {
                        // 遍历所有零件并查询
                        myWidget.dataFull.forEach(function(part, index) {
                            myWidget.queryPartExistence(serviceURL, part, index);
                        });
                    },
                    onFailure: function(error) {
                        console.log("获取服务URL失败:", error);
                        myWidget.displayData(myWidget.dataFull); // 即使失败也显示数据
                    }
                });
            },

            // 查询单个零件是否存在于 PLM 系统
            queryPartExistence: function(serviceURL, part, index) {
                // 构建查询零件的 URL，这里使用零件号作为查询参数
                // 注意：实际的 API 端点可能需要根据您的系统调整
                var urlWAF = serviceURL + "/resources/v1/modeler/dseng/dseng:EngItem/search?$searchStr=name:" + part.partNumber + "+revision:" + part.partRevision;
                var methodWAF = "GET";
                WAFData.proxifiedRequest(urlWAF, {
                    proxy: 'passport',
                    type: "json",
                    // 添加 SecurityContext 头信息
                    headers: {
                        "SecurityContext": "ctx::VPLMProjectLeader.Company Name.Common Space"
                    },
                    onComplete: function(dataResp) {
                        // 根据查询结果更新 isInPLM 值
                        console.log("查询零件" + part.partNumber + "信息:" + dataResp);
                        if (dataResp.totalItems > 0 ) {
                            myWidget.dataFull[index].isInPLM = "Yes";
                        } else {
                            myWidget.dataFull[index].isInPLM = "No";
                        }
                        
                        // 检查是否所有零件都已处理完毕
                        var allProcessed = myWidget.dataFull.every(function(item) {
                            return item.isInPLM !== undefined;
                        });
                        
                        if (allProcessed) {
                            myWidget.displayData(myWidget.dataFull);
                        }
                    },
                    onFailure: function(error) {
                        console.log("查询零件" + part.partNumber + "失败:", error);
                        myWidget.dataFull[index].isInPLM = "No";
                        
                        // 即使失败也继续处理
                        var allProcessed = myWidget.dataFull.every(function(item) {
                            return item.isInPLM !== undefined;
                        });
                        
                        if (allProcessed) {
                            myWidget.displayData(myWidget.dataFull);
                        }
                    }
                });
            },



            //onLoadWidget: function() {
            //    myWidget.displayData(myWidget.dataFull);
            //},

            onLoadWidget: function() {
                // 不再直接显示数据，而是先检查零件是否存在
                myWidget.checkPartsInPLM();
            },
			
			//clickOnRow function parses the data of the row selected by user. It applies color coding to the selected row and invoke the publish method of API module
            clickOnRow: function(ev) {
                var elem = this;
                // 解析行 ID
				var userIdClicked = elem.id;
				var array1 = [];
				var array2=[];
				array1=userIdClicked.split(" ");
                array2.push({
					partNumber: array1[0],
					partRevision: array1[1],
					partInfo: array1[2],
					isInPLM: array1[3]
				});
				
				
				selected= $(elem).attr("rowSelected");
				var wasSelected = selected === "true" ? true : false;
                // 更新选中状态
				if (wasSelected) {
                    //remove the color;
                    $(elem).css("background-color", "");
                    $(elem).attr("rowSelected", "false");
                    //通过 PlatformAPI.publish 发布事件传递选中数据
					PlatformAPI.publish(myWidget.topicName, {FullName: array2, secondClick: wasSelected});
                } else {
                    //set the color
					$("table > tbody > tr").each(function () {
						var currentRow = this;
						$(currentRow).css("background-color", "");		
						$(currentRow).attr("rowSelected", "false");		
					});
                    $(elem).css("background-color", "#79D1FB");
                    $(elem).attr("rowSelected", "true");
                    //通过 PlatformAPI.publish 发布事件传递选中数据
					PlatformAPI.publish(myWidget.topicName, {FullName: array2, secondClick: wasSelected});
                }
            }
		};
        //暴露 myWidget 到 widget 对象
        widget.myWidget = myWidget;

        widget.addEvent("onLoad", myWidget.onLoadWidget);
    });
}
