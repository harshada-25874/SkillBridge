const mongodbQuestions = [
  {
    id: "mongo1",
    question: "What type of database is MongoDB?",
    options: [
      "NoSQL document database",
      "Relational database",
      "Graph database",
      "Hierarchical database"
    ],
    answer: "NoSQL document database"
  },
  {
    id: "mongo2",
    question: "In which format does MongoDB store documents internally?",
    options: ["BSON", "JSON", "XML", "CSV"],
    answer: "BSON"
  },
  {
    id: "mongo3",
    question: "What does BSON stand for?",
    options: [
      "Binary JSON",
      "Basic JSON",
      "Binary Structured Object Notation",
      "Basic Structured Object Notation"
    ],
    answer: "Binary JSON"
  },
  {
    id: "mongo4",
    question: "What is the MongoDB equivalent of a SQL table?",
    options: ["Collection", "Document", "Database", "Schema"],
    answer: "Collection"
  },
  {
    id: "mongo5",
    question: "What is the MongoDB equivalent of a SQL row?",
    options: ["Document", "Collection", "Field", "Database"],
    answer: "Document"
  },
  {
    id: "mongo6",
    question: "What is the MongoDB equivalent of a SQL column?",
    options: ["Field", "Document", "Collection", "Record"],
    answer: "Field"
  },
  {
    id: "mongo7",
    question: "Which command shows all databases in mongosh?",
    options: ["show dbs", "show databases", "list dbs", "db.show()"],
    answer: "show dbs"
  },
  {
    id: "mongo8",
    question: "Which command switches to a database?",
    options: ["use", "switch", "select", "open"],
    answer: "use"
  },
  {
    id: "mongo9",
    question: "Which command shows collections in the current database?",
    options: [
      "show collections",
      "show tables",
      "list collections",
      "db.collections()"
    ],
    answer: "show collections"
  },
  {
    id: "mongo10",
    question: "Which method inserts one document?",
    options: ["insertOne()", "addOne()", "createOne()", "insertSingle()"],
    answer: "insertOne()"
  },

  {
    id: "mongo11",
    question: "Which method inserts multiple documents?",
    options: ["insertMany()", "insertAll()", "addMany()", "createMany()"],
    answer: "insertMany()"
  },
  {
    id: "mongo12",
    question: "Which method finds documents in a collection?",
    options: ["find()", "search()", "get()", "select()"],
    answer: "find()"
  },
  {
    id: "mongo13",
    question: "Which method finds only one matching document?",
    options: ["findOne()", "findSingle()", "getOne()", "selectOne()"],
    answer: "findOne()"
  },
  {
    id: "mongo14",
    question: "Which method updates one matching document?",
    options: ["updateOne()", "changeOne()", "modifyOne()", "editOne()"],
    answer: "updateOne()"
  },
  {
    id: "mongo15",
    question: "Which method updates multiple matching documents?",
    options: ["updateMany()", "updateAll()", "changeMany()", "modifyMany()"],
    answer: "updateMany()"
  },
  {
    id: "mongo16",
    question: "Which method deletes one matching document?",
    options: ["deleteOne()", "removeOne()", "dropOne()", "eraseOne()"],
    answer: "deleteOne()"
  },
  {
    id: "mongo17",
    question: "Which method deletes multiple matching documents?",
    options: ["deleteMany()", "removeMany()", "dropMany()", "eraseMany()"],
    answer: "deleteMany()"
  },
  {
    id: "mongo18",
    question: "Which operator is used to increment a numeric field?",
    options: ["$inc", "$add", "$increase", "$plus"],
    answer: "$inc"
  },
  {
    id: "mongo19",
    question: "Which operator changes the value of a field?",
    options: ["$set", "$change", "$update", "$modify"],
    answer: "$set"
  },
  {
    id: "mongo20",
    question: "Which operator removes a field from a document?",
    options: ["$unset", "$remove", "$delete", "$drop"],
    answer: "$unset"
  },

  {
    id: "mongo21",
    question: "Which operator adds an element to an array?",
    options: ["$push", "$add", "$append", "$insert"],
    answer: "$push"
  },
  {
    id: "mongo22",
    question: "Which operator removes an element from an array?",
    options: ["$pull", "$remove", "$popItem", "$delete"],
    answer: "$pull"
  },
  {
    id: "mongo23",
    question: "Which operator matches values greater than a specified value?",
    options: ["$gt", "$greater", "$more", "$above"],
    answer: "$gt"
  },
  {
    id: "mongo24",
    question: "Which operator matches values greater than or equal to a value?",
    options: ["$gte", "$ge", "$greaterEqual", "$aboveEqual"],
    answer: "$gte"
  },
  {
    id: "mongo25",
    question: "Which operator matches values less than a specified value?",
    options: ["$lt", "$less", "$below", "$under"],
    answer: "$lt"
  },
  {
    id: "mongo26",
    question: "Which operator matches values less than or equal to a value?",
    options: ["$lte", "$le", "$lessEqual", "$belowEqual"],
    answer: "$lte"
  },
  {
    id: "mongo27",
    question: "Which operator means not equal?",
    options: ["$ne", "$notEqual", "$neq", "$different"],
    answer: "$ne"
  },
  {
    id: "mongo28",
    question: "Which operator checks whether a value matches one of several values?",
    options: ["$in", "$inside", "$match", "$any"],
    answer: "$in"
  },
  {
    id: "mongo29",
    question: "Which operator checks whether a value does not match values in an array?",
    options: ["$nin", "$notIn", "$outside", "$none"],
    answer: "$nin"
  },
  {
    id: "mongo30",
    question: "Which operator performs a logical AND?",
    options: ["$and", "$all", "$both", "$every"],
    answer: "$and"
  },

  {
    id: "mongo31",
    question: "Which operator performs a logical OR?",
    options: ["$or", "$either", "$any", "$one"],
    answer: "$or"
  },
  {
    id: "mongo32",
    question: "Which operator performs a logical NOT?",
    options: ["$not", "$no", "$negate", "$false"],
    answer: "$not"
  },
  {
    id: "mongo33",
    question: "What is the default unique identifier field in MongoDB documents?",
    options: ["_id", "id", "key", "_key"],
    answer: "_id"
  },
  {
    id: "mongo34",
    question: "What type is commonly used for automatically generated MongoDB IDs?",
    options: ["ObjectId", "MongoId", "UniqueId", "DocumentId"],
    answer: "ObjectId"
  },
  {
    id: "mongo35",
    question: "Can MongoDB documents have different fields in the same collection?",
    options: ["Yes", "No", "Only two fields", "Only with schemas"],
    answer: "Yes"
  },
  {
    id: "mongo36",
    question: "Which method returns the number of matching documents?",
    options: ["countDocuments()", "count()", "size()", "documentsCount()"],
    answer: "countDocuments()"
  },
  {
    id: "mongo37",
    question: "Which method sorts query results?",
    options: ["sort()", "order()", "arrange()", "sortBy()"],
    answer: "sort()"
  },
  {
    id: "mongo38",
    question: "Which method limits the number of returned documents?",
    options: ["limit()", "max()", "restrict()", "top()"],
    answer: "limit()"
  },
  {
    id: "mongo39",
    question: "Which method skips a specified number of documents?",
    options: ["skip()", "ignore()", "offset()", "jump()"],
    answer: "skip()"
  },
  {
    id: "mongo40",
    question: "Which method is used to create an index?",
    options: ["createIndex()", "makeIndex()", "addIndex()", "indexCreate()"],
    answer: "createIndex()"
  },

  {
    id: "mongo41",
    question: "What is the main purpose of an index in MongoDB?",
    options: [
      "Improve query performance",
      "Store duplicate documents",
      "Delete documents",
      "Create databases"
    ],
    answer: "Improve query performance"
  },
  {
    id: "mongo42",
    question: "Which command displays indexes of a collection?",
    options: [
      "getIndexes()",
      "showIndexes()",
      "listIndexes()",
      "displayIndexes()"
    ],
    answer: "getIndexes()"
  },
  {
    id: "mongo43",
    question: "Which method removes an index?",
    options: ["dropIndex()", "deleteIndex()", "removeIndex()", "clearIndex()"],
    answer: "dropIndex()"
  },
  {
    id: "mongo44",
    question: "What does CRUD stand for?",
    options: [
      "Create, Read, Update, Delete",
      "Create, Run, Update, Delete",
      "Copy, Read, Update, Drop",
      "Create, Retrieve, Use, Delete"
    ],
    answer: "Create, Read, Update, Delete"
  },
  {
    id: "mongo45",
    question: "Which MongoDB feature is used to process data through multiple stages?",
    options: [
      "Aggregation Pipeline",
      "Data Pipeline",
      "Query Chain",
      "Processing Stack"
    ],
    answer: "Aggregation Pipeline"
  },
  {
    id: "mongo46",
    question: "Which aggregation stage filters documents?",
    options: ["$match", "$filter", "$where", "$find"],
    answer: "$match"
  },
  {
    id: "mongo47",
    question: "Which aggregation stage groups documents?",
    options: ["$group", "$collect", "$groupBy", "$combine"],
    answer: "$group"
  },
  {
    id: "mongo48",
    question: "Which aggregation stage sorts documents?",
    options: ["$sort", "$order", "$arrange", "$sortBy"],
    answer: "$sort"
  },
  {
    id: "mongo49",
    question: "Which aggregation stage limits the number of documents?",
    options: ["$limit", "$max", "$restrict", "$top"],
    answer: "$limit"
  },
  {
    id: "mongo50",
    question: "Which aggregation stage skips documents?",
    options: ["$skip", "$ignore", "$offset", "$jump"],
    answer: "$skip"
  },

  {
    id: "mongo51",
    question: "Which aggregation stage creates or reshapes document fields?",
    options: ["$project", "$change", "$reshape", "$fields"],
    answer: "$project"
  },
  {
    id: "mongo52",
    question: "Which MongoDB feature provides high availability through multiple servers?",
    options: ["Replica Set", "Cluster Table", "Mirror Table", "Backup Group"],
    answer: "Replica Set"
  },
  {
    id: "mongo53",
    question: "What is sharding used for?",
    options: [
      "Distributing data across multiple servers",
      "Deleting duplicate data",
      "Creating indexes",
      "Formatting documents"
    ],
    answer: "Distributing data across multiple servers"
  },
  {
    id: "mongo54",
    question: "Which tool provides a graphical interface for MongoDB?",
    options: [
      "MongoDB Compass",
      "MongoDB Designer",
      "MongoDB Studio",
      "MongoDB GUI"
    ],
    answer: "MongoDB Compass"
  },
  {
    id: "mongo55",
    question: "Which shell is commonly used to interact with MongoDB from the command line?",
    options: ["mongosh", "mongoShell", "mongodb-cli", "mongocmd"],
    answer: "mongosh"
  },
  {
    id: "mongo56",
    question: "Which ODM is commonly used with MongoDB in Node.js?",
    options: ["Mongoose", "Sequelize", "Hibernate", "Django"],
    answer: "Mongoose"
  },
  {
    id: "mongo57",
    question: "In Mongoose, what defines the structure of documents?",
    options: ["Schema", "Model", "Collection", "Controller"],
    answer: "Schema"
  },
  {
    id: "mongo58",
    question: "In Mongoose, what is created from a schema to interact with a collection?",
    options: ["Model", "Controller", "Router", "Database"],
    answer: "Model"
  },
  {
    id: "mongo59",
    question: "Which MongoDB method can remove an entire collection?",
    options: ["drop()", "deleteCollection()", "remove()", "clear()"],
    answer: "drop()"
  },
  {
    id: "mongo60",
    question: "Which command deletes the current database?",
    options: ["db.dropDatabase()", "db.deleteDatabase()", "db.removeDatabase()", "drop db"],
    answer: "db.dropDatabase()"
  }
];

export default mongodbQuestions;