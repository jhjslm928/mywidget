function executeWidgetCode() {
    require(["DS/TagNavigatorProxy/TagNavigatorProxy"], function(TagNavigatorProxy) {
        var myWidget = {
			 
            dataFull: [
                {
                    firstName: "John",
                    lastName: "Doe",
                    userId: "JD1"
                },
                {
                    firstName: "Jane",
                    lastName: "Doe",
                    userId: "JD2"
                },
                {
                    firstName: "David",
                    lastName: "Doe",
                    userId: "DD1"
                },
                {
                    firstName: "David",
                    lastName: "Black",
                    userId: "DB1"
                },
                {
                    firstName: "David",
                    lastName: "White",
                    userId: "DW1"
                },
                {
                    firstName: "John",
                    lastName: "Black",
                    userId: "JB1"
                }
            ],
			//tag summary 创建搜索摘要  可根据实际需求通过后台分组查询动态生成摘要
			dataDB: [ 
			   {'object' : 'jhn', 'sixw' : 'ds6w:who/firstName',  'dispValue' : 'John',  'type' : 'string', 'count' : 2 }, 
			   {'object' : 'jne', 'sixw' : 'ds6w:who/firstName',  'dispValue' : 'Jane1',  'type' : 'string', 'count' : 1 } , 
			   {'object' : 'dvd', 'sixw' : 'ds6w:who/firstName',  'dispValue' : 'David', 'type' : 'string', 'count' : 3 }
				 
			],
			

            displayData: function(arrData) {
                var tableHTML = "<table><thead><tr><th>First Name</th><th>Last Name</th><th>userId</th></tr></thead><tbody>";

                for (var i = 0; i < arrData.length; i++) {
                    tableHTML =
                        tableHTML + "<tr><td>" + arrData[i].firstName + "</td><td>" + arrData[i].lastName + "</td><td>" + arrData[i].userId + "</td></tr>";
                }

                tableHTML += "</tbody></table>";

                widget.body.innerHTML = tableHTML;
            },


            onLoadWidget: function() {
				myWidget.displayData(myWidget.dataFull);
				//initializing tagger
				myWidget.initTagger();
			},
			//1.初始化 6WTagger
			initTagger: function() {
				//过滤模式的值为“FilteringOnServer” 服务端过滤
				var options = {					
                   	widgetId: widget.id,
                   	filteringMode: "FilteringOnServer"
                };
		    //创建代理
				myWidget.taggerProxy = TagNavigatorProxy.createProxy(options);
				//设置标签选中回调函数'onFilterChange'
				myWidget.taggerProxy.addEvent('onFilterChange',myWidget.onFilterChange );
				//过滤事件初始化
				myWidget.onFilterChange(null);
				
			},
			//Function for displaying the data inside widget
			onFilterChange: function(filter) {
				//设置6WTagger过滤标签
				myWidget.taggerProxy.setTags(null,myWidget.dataDB);
			//提取选中标签过滤属性|值 
				var subjectno=myWidget.subjectFromTags(filter);
					var arrResult=[];
					//通过属性值过滤最终显示数据 实际应用中，可通过属性值过滤查询显示数据
					for (var i = 0; i < myWidget.dataFull.length; i++) {
					var objData = myWidget.dataFull[i];
					if (subjectno.indexOf(objData.firstName) !== -1) {
						arrResult.push(objData);
						myWidget.displayData(arrResult);
					}
                }
				//无数据 显示全部数据
				if((subjectno.length)===0) {
					//No result and no filters applied : Filters are probably cleared !
                    arrResult = myWidget.dataFull;
					myWidget.displayData(arrResult);
				}
			},
			
			//Return subjects
			subjectFromTags : function (filter) {			
				var listSubject = [];
				var subjectDBFiltered = {};
				//自定义的过滤标签
				var subjectDBCopy = myWidget.dataDB;
				var atLeastOnFilter=false;
				if ( filter && filter.allfilters ) {
					//ds6w:who/firstName:[] 实际选中的标签
					var allFilters=filter.allfilters; 
					for (var predicate in allFilters) { 					
						atLeastOnFilter=true;
						listSubject = [];
						//[{'object' : 'jhn',  'disptext' : 'John'},...]
						var predicateObjects= allFilters[predicate];
						for ( var couple in predicateObjects ) {
							//jhn
							var object=predicateObjects[couple].object;
							//sixw object 比较
							for (var subject in subjectDBCopy) {
								var SubjectArray=[];
								SubjectArray.push(subjectDBCopy[subject]);
								var i=0;
								var found= false;								
								while ( ! found &&  ( i< SubjectArray.length )  ) {
									var objectToComp = SubjectArray[i].object;
									var predicateToComp = SubjectArray[i].sixw; 
									if ( ( objectToComp === object ) && ( predicateToComp === predicate  ) ) {
										listSubject.push(SubjectArray[i].dispValue);
										found = true;
									}
									i++;
								}
							}							
						}
					}
				}
				return listSubject;
			},
			onSearchWidget: function(searchQuery) {
                var arrResult = [];
                for (var i = 0; i < myWidget.dataFull.length; i++) {
                    var objData = myWidget.dataFull[i];
                    if (objData.firstName === searchQuery || objData.lastName === searchQuery) {
                        arrResult.push(objData);
                    }
                }
                myWidget.displayData(arrResult);
            },

            onResetSearchWidget: function() {
                myWidget.displayData(myWidget.dataFull);
            }
        };

        widget.addEvent("onLoad", myWidget.onLoadWidget);
        widget.addEvent("onSearch", myWidget.onSearchWidget);
        widget.addEvent("onResetSearch", myWidget.onResetSearchWidget);
    });
}