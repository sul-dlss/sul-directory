$(function(){
     $('#staffdir').dataTable(
         { "aoColumns": [ null, { "bSortable": false }, { "bSortable": false }, { "bSortable": false }, { "bSortable": false } ],
           "oLanguage": { "sSearch" : "Search this list" },
           "oSearch": {"bSmart": false},
            "bStateSave": true,
           "iDisplayLength": 25,
           "pagingType" : "simple"
         })
        .columnFilter({
                  sPlaceHolder: "head:before",
                  aoColumns: [ null,
                              { type: "select", "bSmart": false, "bRegex": false },
                              null,
                              null,
                              null,
                             ]
      });
});
