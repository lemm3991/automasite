const {loadCatalog,validateCatalog}=require('./lib/ui-enhancement.cjs');
try {const result=validateCatalog(loadCatalog());console.log(JSON.stringify(result,null,2));process.exitCode=result.passed?0:1;}
catch(error){console.error(error.message);process.exitCode=1;}
