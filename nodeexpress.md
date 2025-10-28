| Prefix            | Description                                   | Example Output/Usage                                                                                   |
|-------------------|-----------------------------------------------|--------------------------------------------------------------------------------------------------------|
| xrouteadv         | Advanced Express router full resource CRUD     | route('/', .get(), .post()); route('/:id', .get(), .put(), .delete()); custom actions, upload, protect |
| xroutecustom      | Custom action POST/GET route                  | router.route('/:id/accept').post(carController.acceptCar);                                             |
| xrouteupload      | Upload route with auth middleware             | router.post('/uploadCar', uploadImagesArray, resizePerfumePhotos, createCar);                         |
| xroutechain       | Chained CRUD pattern for GET/POST/PUT/DELETE  | router.route('/path').get().post(); router.route('/path/:id').get().put().delete();                    |
| xrgetpost         | Route chaining for GET and POST               | router.route('/path').get(controller.getAll).post(controller.create);                                  |
| xrgetputdel       | Route chaining for GET, PUT, DELETE (by id)   | router.route('/path/:id').get(controller.getOne).put(controller.update).delete(controller.delete);      |
| xrget             | GET route                                     | router.get('/path', controller.get);                                                                   |
| xrpost            | POST route                                    | router.post('/path', controller.create);                                                               |
| xrput             | PUT route by id                               | router.put('/path/:id', controller.update);                                                            |
| xrdel             | DELETE route by id                            | router.delete('/path/:id', controller.delete);                                                         |
| xrcustomp         | Custom action POST on id                      | router.post('/path/:id/action', controller.handler);                                                   |
| xrcustomg         | Custom action GET on id                       | router.get('/path/:id/action', controller.handler);                                                    |
| xrwithauth        | Route protected by auth middleware            | router.get('/path', authController.protect, controller.handler);                                       |
| xrmws             | Route with multiple middlewares               | router.get('/path', [mw1, mw2], controller.handler);                                                   |
| xrupload          | POST upload route with two middlewares        | router.post('/upload', controller.uploadImagesArray, controller.resizeImages, controller.createCar);    |
| xr404             | Wildcard 404 route                            | router.all('*', (req, res) => res.status(404).json({ message: 'Route Not Found' }));                  |
| xrparam           | Route with :id param                          | router.get('/path/:id', controller.handler);                                                           |
| xrquery           | Route with query param                        | router.get('/path', (req, res) => { const { q } = req.query; });                                       |
| xrasync           | Async route handler                           | router.get('/path', async (req, res, next) => { try {} catch(e){ next(e);} });                         |
| xrval             | Route with validator                          | router.post('/path', [validator], controller.create);                                                  |
| xrpatch           | PATCH route                                   | router.patch('/path/:id', controller.patch);                                                           |
| xrbulk            | Bulk POST route                               | router.post('/path/bulk', controller.bulkHandler);                                                     |
| xrstatus          | POST status change                            | router.post('/path/:id/status', controller.statusHandler);                                             |
| xrfilter          | GET list with filter                          | router.get('/path', controller.listWithFilter);                                                        |
| xrpagination      | GET list with pagination                      | router.get('/path', controller.listWithPagination);                                                    |
| xrdownload        | GET file download                             | router.get('/path/:id/download', controller.download);                                                 |
| xrrole            | Route with role restriction                   | router.get('/path', authController.protect, authController.restrictTo('admin'), controller.handler);   |
| xrsoftdel         | Soft DELETE route                             | router.delete('/path/:id/soft', controller.softDelete);                                                |
| xrrestore         | PATCH restore route                           | router.patch('/path/:id/restore', controller.restore);                                                 |
| xrstats           | GET stats route                               | router.get('/path/stats', controller.stats);                                                           |
| xrtoggle          | PATCH toggle active                           | router.patch('/path/:id/toggle', controller.toggleActive);                                             |
| xrexport          | GET export data                               | router.get('/path/export', controller.exportData);                                                     |
| xrmwctrl          | Route with single custom middleware           | router.get('/path', middleware, controller.handler);                                                   |
| xrlogin           | Login route                                   | router.post('/login', authController.login);                                                           |
| xrlogout          | Logout route                                  | router.get('/logout', authController.logout);                                                          |
| xrregister        | Register route                                | router.post('/register', authController.register);                                                     |
| xrresetpw         | Reset password route                          | router.post('/reset-password', authController.resetPassword);                                          |




| Prefix           | Description                                             | Example Output/Usage                                                                                             |
|------------------|---------------------------------------------------------|------------------------------------------------------------------------------------------------------------------|
| xrprotect        | Route with protect middleware                           | router.get('/path', authController.protect, controller.handler);                                                 |
| xrchecklogin     | Route with CheckLoggedIn middleware                     | router.get('/path', authController.CheckLoggedIn, controller.handler);                                           |
| xradmin          | Route with admin restriction                            | router.get('/path', authController.protect, authController.restrictTo('admin'), controller.handler);             |
| xrroleany        | Route with custom role restriction                      | router.get('/path', authController.protect, authController.restrictTo('role'), controller.handler);              |
| xrmultimw        | Route with protect, CheckLoggedIn, and custom MW        | router.get('/path', authController.protect, authController.CheckLoggedIn, mw, controller.handler);               |
| xrprc            | Route with protect, restrictTo, custom MW               | router.get('/path', authController.protect, authController.restrictTo('role'), mw, controller.handler);          |
| xrpupload        | Protected upload route                                  | router.post('/path', authController.protect, controller.uploadImagesArray, controller.resizeImages, create);     |
| xrpval           | Protected route with validator                          | router.post('/path', authController.protect, validator, controller.handler);                                     |
| xrpparam         | Protected route with :id param                          | router.get('/path/:id', authController.protect, controller.handler);                                             |
| xrpasync         | Protected route with async handler                      | router.get('/path', authController.protect, async (req, res, next) => {...});                                    |
| xrprparam        | Route with protect, restrictTo, and :id param           | router.get('/path/:id', authController.protect, authController.restrictTo('role'), controller.handler);          |
| xrprupload       | Protected, restricted, upload route                     | router.post('/path', authController.protect, authController.restrictTo('role'), uploadImagesArray, ...);         |
| xrcheckrestrict  | Route with CheckLoggedIn and restrictTo                 | router.get('/path', authController.CheckLoggedIn, authController.restrictTo('role'), controller.handler);        |
| xrcheck          | Route with CheckLoggedIn only                           | router.get('/path', authController.CheckLoggedIn, controller.handler);                                           |
| xrpmws           | Route with protect and other middlewares (array form)   | router.get('/path', [authController.protect, mw1, mw2], controller.handler);                                     |
| xrroles          | Route restrict to multiple roles                        | router.get('/path', authController.protect, authController.restrictTo('admin', 'manager'), controller.handler); |
| xrprv            | Route with protect, restrictTo, and validator           | router.post('/path', authController.protect, authController.restrictTo('role'), validator, controller.handler);  |
| xrprpmws         | Route with protect, restrictTo, param, multi MWs        | router.get('/path/:id', authController.protect, authController.restrictTo('role'), mw1, mw2, controller.handler);|
| xrprcustom       | Route with protect, restrictTo, custom action           | router.post('/path/:id/action', authController.protect, authController.restrictTo('role'), controller.handler);  |
| xrpruploadcustom | Route with protect, restrict, upload, custom action     | router.post('/path/:id/action', authController.protect, authController.restrictTo('role'), uploadImagesArray, ...); |
| xrpcheckrupload  | Route with protect, CheckLoggedIn, restrict, upload     | router.post('/path', authController.protect, authController.CheckLoggedIn, authController.restrictTo('role'), uploadImagesArray, ...); |


| Prefix             | Description                          | Example Output/Usage                                                  |
|--------------------|--------------------------------------|-----------------------------------------------------------------------|
| mgimport           | Import mongoose                      | const mongoose = require('mongoose');                                 |
| mgschema           | Schema with options                  | const FooSchema = new mongoose.Schema({ ... }, { timestamps: true }); |
| mgexport           | Export model                         | const Foo = mongoose.model('Foo', FooSchema); module.exports = Foo;   |
| mgstr              | String field                         | field: { type: String },                                              |
| mgnum              | Number field                         | field: { type: Number },                                              |
| mgbool             | Boolean field                        | field: { type: Boolean },                                             |
| mgdate             | Date field                           | field: { type: Date },                                                |
| mgobjid            | ObjectId ref field                   | field: { type: mongoose.Schema.Types.ObjectId, ref: 'Model' },        |
| mgarrstr           | Array of strings                     | field: [{ type: String }],                                            |
| mgarrnum           | Array of numbers                     | field: [{ type: Number }],                                            |
| mgarrid            | Array of ObjectId refs               | field: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Model' }],      |
| mgarrnest          | Array of nested objects              | field: [{ ... }],                                                     |
| mgnest             | Nested object                        | field: { ... },                                                       |
| mgmixed            | Mixed type                           | field: { type: mongoose.Schema.Types.Mixed },                         |
| mgreq              | Required                             | required: true                                                        |
| mgdef              | Default                              | default: value                                                        |
| mguniq             | Unique                               | unique: true                                                          |
| mgenum             | Enum                                 | enum: ['A', 'B']                                                      |
| mgmin              | Min                                  | min: 0                                                                |
| mgmax              | Max                                  | max: 100                                                              |
| mgidx              | Index                                | index: true                                                           |
| mgindex            | Add schema index                     | FooSchema.index({ field: 1 });                                        |
| mgopts             | Schema options                       | { timestamps: true, ... }                                             |
| mgvirtual          | Virtual property                     | FooSchema.virtual('bar').get(function () { ... });                    |
| mgvirtualpop       | Virtual populate                     | userSchema.virtual('reviews', { ref: 'Review', ... });                |
| mgpresave          | Pre-save middleware                  | FooSchema.pre('save', function(next) { ... });                        |
| mgprefind          | Pre-find auto-populate               | userSchema.pre(/^find/, function(next) { this.populate({ ... }); });  |
| mgpreval           | Pre-validate middleware              | FooSchema.pre('validate', function(next) { ... });                    |
| mgbcryptreq        | Require bcrypt                       | const bcrypt = require('bcryptjs');                                   |
| mgcryptoreq        | Require crypto                       | const crypto = require('crypto');                                     |
| mgpasshash         | Pre-save hash password               | userSchema.pre('save', async function(next) { ... });                 |
| mgpasscheck        | Check password method                | userSchema.methods.checkPassword = async function(...) { ... };        |
| mgpasschanged      | Check password changed after JWT     | userSchema.methods.passwordChangedAfter = function(...) { ... };       |
| mgresetpw          | Create reset token method            | userSchema.methods.createResetToken = function() { ... };             |
| mgmethod           | Instance method                      | FooSchema.methods.methodName = function(args) { ... };                |
| mgstatic           | Static method                        | FooSchema.statics.staticName = function(args) { ... };                |
| mgfindid           | Find by ID                           | Model.findById(id)                                                    |
| mgfindone          | Find one                             | Model.findOne({ field: value })                                       |
| mgfind             | Find all                             | Model.find({ field: value })                                          |
| mgpop              | Find and populate                    | Model.find().populate('field')                                        |
| mgupdate           | Update one                           | Model.updateOne({ _id: id }, { ... })                                 |
| mgdelete           | Delete one                           | Model.deleteOne({ _id: id })                                          |
| mgagg              | Aggregate                            | Model.aggregate([ ... ])                                              |
| mgcount            | Count documents                      | Model.countDocuments({ ... })                                         |
| mgexists           | Exists query                         | Model.exists({ ... })                                                 |
| mgdistinct         | Distinct values                      | Model.distinct('field')                                               |
| mgplugin           | Attach plugin                        | FooSchema.plugin(plugin);                                             |
| mgtojson           | Custom toJSON                        | FooSchema.set('toJSON', { ... });                                     |
| mgemail            | Email field                          | email: { type: String, required: true, unique: true, ... },           |
| mgusername         | Username field                       | username: { type: String, required: true, unique: true, ... },        |
| mgpassword         | Password field                       | password: { type: String, required: true, minlength: 8, ... },        |
| mgrole             | Role field                           | role: { type: String, enum: ['user', 'admin'], default: 'user' },     |
| mgavatar           | Avatar field                         | avatar: { type: String },                                             |
| mgcreated          | Created/Updated timestamps           | createdAt: { type: Date, default: Date.now }, ...                     |













| Prefix          | Description                        | Example Output/Usage                                                 |
|-----------------|------------------------------------|---------------------------------------------------------------------|
| ctrlimport      | Import a model                     | const Model = require('../models/modelName');                       |
| ctrlapperr      | Import AppError                    | const AppError = require('../utils/AppError');                      |
| ctrlcatchasync  | Import catchAsync                  | const catchAsync = require('../utils/catchAsync');                  |
| ctrlcrypto      | Import crypto                      | const crypto = require('crypto');                                   |
| ctrljwt         | Import jsonwebtoken                | const jsonwebtoken = require('jsonwebtoken');                       |
| ctrlgetall      | Get all documents                  | exports.getAllModel = catchAsync(async (req, res, next) => {...});  |
| ctrlgetone      | Get one document by ID             | exports.getOneModel = catchAsync(async (req, res, next) => {...});  |
| ctrlcreate      | Create document                    | exports.createModel = catchAsync(async (req, res, next) => {...});  |
| ctrlupdate      | Update document                    | exports.updateModel = catchAsync(async (req, res, next) => {...});  |
| ctrldelete      | Delete document                    | exports.deleteModel = catchAsync(async (req, res, next) => {...});  |
| ctrlfindfilter  | Find by filter                     | exports.getModelByFilter = catchAsync(async (req, res, next) =>...);|
| ctrlpop         | Get by id and populate             | exports.getPopulatedModel = catchAsync(...);                        |
| ctrlagg         | Aggregate controller               | exports.aggregateModel = catchAsync(...);                           |
| ctrlsoftdel     | Soft delete controller             | exports.softDeleteModel = catchAsync(...);                          |
| ctrlpaginate    | Pagination controller              | exports.getModelPaginated = catchAsync(...);                        |
| ctrlsearch      | Text search controller             | exports.searchModel = catchAsync(...);                              |
| ctrlerrcast     | Handle CastError                   | const handleCastErrorDB = (err) => {...};                           |
| ctrlerrdup      | Handle duplicate error             | const handleDuplicateFieldsDB = (err) => {...};                     |
| ctrlerrval      | Handle validation error            | const handleValidationErrorDB = (err) => {...};                     |
| ctrlcreatetoken | Create JWT token                   | const createToken = userId => {...};                                |
| ctrlsendtoken   | Send JWT token                     | const sendToken = (user, statusCode, res, message) => {...};        |
| ctrlsignup      | Signup controller                  | exports.signup = catchAsync(...);                                   |
| ctrllogin       | Login controller                   | exports.login = catchAsync(...);                                    |
| ctrllogout      | Logout controller                  | exports.logout = catchAsync(...);                                   |
| ctrlprotect     | Protect (JWT Auth) controller      | exports.protect = catchAsync(...);                                  |
| ctrlisloggedin  | Check if user is logged in         | exports.isLoggedin = catchAsync(...);                               |
| ctrlchecklogin  | CheckLoggedIn controller           | exports.CheckLoggedIn = catchAsync(...);                            |
| ctrlrestrict    | RestrictTo roles controller        | exports.restrictTo = (...roles) => {...};                           |
| ctrlforgetpw    | Forget password controller         | exports.forgetPassword = catchAsync(...);                           |
| ctrlresetpw     | Reset password controller          | exports.resetPassword = catchAsync(...);                            |
| ctrlupdatepw    | Update user password               | exports.updateUserPassword = catchAsync(...);                       |


| Prefix             | Description                       | Example Output/Usage                                                      |
|--------------------|-----------------------------------|--------------------------------------------------------------------------|
| ctrltrycatch       | Try-catch block                   | try { ... } catch (err) { next(err); }                                   |
| ctrlsendres        | Send response with message & data | res.status(200).json({ status: 'success', message: 'Done!', data })      |
| ctrlcheckbody      | Check body field presence         | if (!req.body.field) { return next(new AppError(400, '...')); }          |
| ctrlcheckexists    | Check if doc exists               | const item = await Model.findById(id); if (!item) return next(new ...)   |
| ctrlpopmany        | Populate multiple fields          | Model.find().populate('field1').populate('field2')                       |
| ctrlpopnested      | Nested populate                   | Model.find().populate({ path: 'a', populate: { path: 'b' } })            |
| ctrlupdatefields   | Update only fields in req.body    | Object.keys(req.body).forEach(key => { doc[key] = req.body[key]; });     |
| ctrlbulkinsert     | Bulk insert controller            | Model.insertMany(req.body.array);                                        |
| ctrlsoftrestore    | Restore soft-deleted doc          | Model.findByIdAndUpdate(id, { deleted: false }, { new: true })           |
| ctrldelmany        | Delete many documents             | Model.deleteMany({ _id: { $in: req.body.ids } })                         |
| ctrlbyuser         | Get docs by user                  | Model.find({ user: req.user._id })                                       |
| ctrlsearchregex    | Search with regex                 | Model.find({ field: { $regex: req.query.q, $options: 'i' } })            |
| ctrlcount          | Get count of documents            | Model.countDocuments()                                                   |
| ctrlupload         | Handle file upload                | if (!req.file) ...; res.status(200).json({ file: req.file })             |
| ctrlbatchupdate    | Batch update documents            | Promise.all(req.body.items.map(...))                                     |
| ctrlexportcsv      | Export data as CSV                | json2csv, res.attachment('file.csv').send(csv);                          |
| ctrladdtoarray     | Add item to array field           | doc.arrayField.push(req.body); await doc.save();                         |
| ctrlremovefromarr  | Remove item from array field      | doc.arrayField.pull({ _id: req.body._id }); await doc.save();            |
| ctrlincrfield      | Increment a numeric field         | Model.findByIdAndUpdate(id, { $inc: { field: 1 } }, { new: true })       |
| ctrlbulkwrite      | Bulk write operations             | Model.bulkWrite(req.body.operations);                                    |
| ctrlreplace        | Replace a document                | Model.findOneAndReplace({ _id: id }, req.body, { new: true })            |
| ctrlcustomquery    | Custom query controller           | const { field } = req.query; Model.find({ field });                      |
| ctrlpaginationmeta | Pagination with meta in response  | { page, pages, count, data }                                             |





| Prefix           | Description                | Example Usage                                             |
|------------------|---------------------------|----------------------------------------------------------|
| ctrl200          | 200 OK response            | res.status(200).json({ status: 'success' });             |
| ctrl201          | 201 Created response       | res.status(201).json({ status: 'success', data });       |
| ctrl204          | 204 Deleted/no content     | res.status(204).json({ status: 'success', data: null }); |
| ctrlnext404      | 404 error next             | return next(new AppError(404, 'Resource not found'));    |
| ctrlnext400      | 400 error next             | return next(new AppError(400, 'Bad request'));           |
| ctrlnext401      | 401 error next             | return next(new AppError(401, 'Unauthorized'));          |
| ctrlnext403      | 403 error next             | return next(new AppError(403, 'Forbidden'));             |
| ctrlasync        | Async controller skeleton  | exports.handler = catchAsync(async (req, res, next) => {})|
| ctrlfindid       | Find by id                 | const doc = await Model.findById(req.params.id);         |
| ctrlfindone      | Find one                   | const doc = await Model.findOne({ field: value });       |
| ctrlfind         | Find many                  | const docs = await Model.find(filter);                   |
| ctrlcreateone    | Create one                 | const doc = await Model.create(req.body);                |
| ctrlupdateid     | Update by id               | Model.findByIdAndUpdate(req.params.id, req.body, {...}); |
| ctrldeleteid     | Delete by id               | Model.findByIdAndDelete(req.params.id);                  |
| ctrlcheckdoc     | 404 if doc not found       | if (!doc) return next(new AppError(404, '...'));         |
| ctrlcheckbody    | Check body required        | if (!req.body.field) return next(new AppError(400, '...'))|
| ctrlcheckquery   | Check query required       | if (!req.query.field) return next(new AppError(400, '...'))|
| ctrlsetuser      | Set req.body.user          | req.body.user = req.user._id;                            |
| ctrlsetparamid   | Set field from param id    | req.body.field = req.params.id;                          |
| ctrlresdata      | Send data JSON             | res.status(200).json({ status: 'success', data: doc });  |
| ctrlpopshort     | Find by id and populate    | Model.findById(req.params.id).populate('field');         |
| ctrltry          | Try/catch block            | try { ... } catch (err) { next(err); }                   |
| ctrljwtsign      | Sign JWT                   | jsonwebtoken.sign({ id: user._id }, ...);                |
| ctrljwtverify    | Verify JWT                 | await promisify(jsonwebtoken.verify)(token, ...);         |
| ctrlbcrypthash   | Bcrypt hash                | await bcrypt.hash(password, 12);                         |
| ctrlbcryptcompare| Bcrypt compare             | await bcrypt.compare(password, doc.password);            |
| ctrlmaperrors    | Map validation errors      | Object.values(err.errors).map(e => e.message);           |
| ctrlfor          | For loop                   | for (let i = 0; i < arr.length; i++) { ... }             |
| ctrlforeach      | forEach loop               | arr.forEach(item => { ... });                            |
| ctrlmap          | Map array                  | const result = arr.map(item => ...);                     |
| ctrlexport       | Export handler             | exports.handler = (req, res, next) => { ... };           |
| ctrlsort         | Sort results               | Model.find().sort('field');                              |
| ctrllimit        | Limit results              | Model.find().limit(5);                                   |
| ctrlskip         | Skip results               | Model.find().skip(5);                                    |
| ctrlselect       | Select fields              | Model.find().select('fields');                           |
| ctrlcountdocs    | Count documents            | Model.countDocuments();                                  |
| ctrlexists       | Exists query               | Model.exists({ field: value });                          |
| ctrllog          | Console log                | console.log(msg);                                        |
| ctrlreturn       | Return JSON                | return res.status(200).json(response);                   |
| ctrlthrowerr     | Throw error                | throw new AppError(400, 'Error message');                |



| Prefix    | Description                                   | Example Output/Usage                                                                                   |
|-----------|-----------------------------------------------|--------------------------------------------------------------------------------------------------------|
| xroute    | Basic Express route file                      | router.get('/path', (req, res) => { res.send('Description'); });                                       |
| xroutec   | Express route with controller function         | router.get('/path', controllerName.method);                                                            |
| xroutemw  | Express route with middleware                 | router.get('/path', middleware, (req, res) => { res.send('Protected route'); });                       |
| xrresource| Full RESTful routes for a resource            | router.get('/', ...); router.get('/:id', ...); router.post('/', ...); router.put('/:id', ...); router.delete('/:id', ...); |
| xroutep   | Express route with route params               | router.get('/:param', (req, res) => { res.json({ param }); });                                         |
| xrouteq   | Express route with query params               | router.get('/', (req, res) => { const { queryParam } = req.query; res.json({ queryParam }); });         |
| xroutea   | Express route with async handler and error catching | router.get('/path', async (req, res, next) => { try { ... } catch (err) { next(err); } });           |
| xrmod     | Express modular router export pattern         | const router = express.Router(); ... module.exports = router;                                          |
| xroutev   | Express route with express-validator middleware | router.post('/path', [body('field').notEmpty()], (req, res) => { ... });                              |
| xrfile    | Express route for file upload using multer    | router.post('/upload', upload.single('file'), (req, res) => { res.json({ file: req.file }); });        |
