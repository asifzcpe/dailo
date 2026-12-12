import {
    queryParams,
    type RouteQueryOptions,
    type RouteDefinition,
    type RouteFormDefinition,
    applyUrlDefaults,
} from './../../wayfinder';
/**
 * @see \App\Http\Controllers\ExpenseController::create
 * @see app/Http/Controllers/ExpenseController.php:24
 * @route '/b/{business}/expenses/create'
 */
export const create = (
    args:
        | { business: number | { id: number } }
        | [business: number | { id: number }]
        | number
        | { id: number },
    options?: RouteQueryOptions,
): RouteDefinition<'get'> => ({
    url: create.url(args, options),
    method: 'get',
});

create.definition = {
    methods: ['get', 'head'],
    url: '/b/{business}/expenses/create',
} satisfies RouteDefinition<['get', 'head']>;

/**
 * @see \App\Http\Controllers\ExpenseController::create
 * @see app/Http/Controllers/ExpenseController.php:24
 * @route '/b/{business}/expenses/create'
 */
create.url = (
    args:
        | { business: number | { id: number } }
        | [business: number | { id: number }]
        | number
        | { id: number },
    options?: RouteQueryOptions,
) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { business: args };
    }

    if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
        args = { business: args.id };
    }

    if (Array.isArray(args)) {
        args = {
            business: args[0],
        };
    }

    args = applyUrlDefaults(args);

    const parsedArgs = {
        business:
            typeof args.business === 'object'
                ? args.business.id
                : args.business,
    };

    return (
        create.definition.url
            .replace('{business}', parsedArgs.business.toString())
            .replace(/\/+$/, '') + queryParams(options)
    );
};

/**
 * @see \App\Http\Controllers\ExpenseController::create
 * @see app/Http/Controllers/ExpenseController.php:24
 * @route '/b/{business}/expenses/create'
 */
create.get = (
    args:
        | { business: number | { id: number } }
        | [business: number | { id: number }]
        | number
        | { id: number },
    options?: RouteQueryOptions,
): RouteDefinition<'get'> => ({
    url: create.url(args, options),
    method: 'get',
});

/**
 * @see \App\Http\Controllers\ExpenseController::create
 * @see app/Http/Controllers/ExpenseController.php:24
 * @route '/b/{business}/expenses/create'
 */
create.head = (
    args:
        | { business: number | { id: number } }
        | [business: number | { id: number }]
        | number
        | { id: number },
    options?: RouteQueryOptions,
): RouteDefinition<'head'> => ({
    url: create.url(args, options),
    method: 'head',
});

/**
 * @see \App\Http\Controllers\ExpenseController::create
 * @see app/Http/Controllers/ExpenseController.php:24
 * @route '/b/{business}/expenses/create'
 */
const createForm = (
    args:
        | { business: number | { id: number } }
        | [business: number | { id: number }]
        | number
        | { id: number },
    options?: RouteQueryOptions,
): RouteFormDefinition<'get'> => ({
    action: create.url(args, options),
    method: 'get',
});

/**
 * @see \App\Http\Controllers\ExpenseController::create
 * @see app/Http/Controllers/ExpenseController.php:24
 * @route '/b/{business}/expenses/create'
 */
createForm.get = (
    args:
        | { business: number | { id: number } }
        | [business: number | { id: number }]
        | number
        | { id: number },
    options?: RouteQueryOptions,
): RouteFormDefinition<'get'> => ({
    action: create.url(args, options),
    method: 'get',
});

/**
 * @see \App\Http\Controllers\ExpenseController::create
 * @see app/Http/Controllers/ExpenseController.php:24
 * @route '/b/{business}/expenses/create'
 */
createForm.head = (
    args:
        | { business: number | { id: number } }
        | [business: number | { id: number }]
        | number
        | { id: number },
    options?: RouteQueryOptions,
): RouteFormDefinition<'get'> => ({
    action: create.url(args, {
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'HEAD',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        },
    }),
    method: 'get',
});

create.form = createForm;

/**
 * @see \App\Http\Controllers\ExpenseController::store
 * @see app/Http/Controllers/ExpenseController.php:29
 * @route '/b/{business}/expenses'
 */
export const store = (
    args:
        | { business: number | { id: number } }
        | [business: number | { id: number }]
        | number
        | { id: number },
    options?: RouteQueryOptions,
): RouteDefinition<'post'> => ({
    url: store.url(args, options),
    method: 'post',
});

store.definition = {
    methods: ['post'],
    url: '/b/{business}/expenses',
} satisfies RouteDefinition<['post']>;

/**
 * @see \App\Http\Controllers\ExpenseController::store
 * @see app/Http/Controllers/ExpenseController.php:29
 * @route '/b/{business}/expenses'
 */
store.url = (
    args:
        | { business: number | { id: number } }
        | [business: number | { id: number }]
        | number
        | { id: number },
    options?: RouteQueryOptions,
) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { business: args };
    }

    if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
        args = { business: args.id };
    }

    if (Array.isArray(args)) {
        args = {
            business: args[0],
        };
    }

    args = applyUrlDefaults(args);

    const parsedArgs = {
        business:
            typeof args.business === 'object'
                ? args.business.id
                : args.business,
    };

    return (
        store.definition.url
            .replace('{business}', parsedArgs.business.toString())
            .replace(/\/+$/, '') + queryParams(options)
    );
};

/**
 * @see \App\Http\Controllers\ExpenseController::store
 * @see app/Http/Controllers/ExpenseController.php:29
 * @route '/b/{business}/expenses'
 */
store.post = (
    args:
        | { business: number | { id: number } }
        | [business: number | { id: number }]
        | number
        | { id: number },
    options?: RouteQueryOptions,
): RouteDefinition<'post'> => ({
    url: store.url(args, options),
    method: 'post',
});

/**
 * @see \App\Http\Controllers\ExpenseController::store
 * @see app/Http/Controllers/ExpenseController.php:29
 * @route '/b/{business}/expenses'
 */
const storeForm = (
    args:
        | { business: number | { id: number } }
        | [business: number | { id: number }]
        | number
        | { id: number },
    options?: RouteQueryOptions,
): RouteFormDefinition<'post'> => ({
    action: store.url(args, options),
    method: 'post',
});

/**
 * @see \App\Http\Controllers\ExpenseController::store
 * @see app/Http/Controllers/ExpenseController.php:29
 * @route '/b/{business}/expenses'
 */
storeForm.post = (
    args:
        | { business: number | { id: number } }
        | [business: number | { id: number }]
        | number
        | { id: number },
    options?: RouteQueryOptions,
): RouteFormDefinition<'post'> => ({
    action: store.url(args, options),
    method: 'post',
});

store.form = storeForm;

/**
 * @see \App\Http\Controllers\ExpenseController::edit
 * @see app/Http/Controllers/ExpenseController.php:38
 * @route '/b/{business}/expenses/{expense}/correct'
 */
export const edit = (
    args:
        | {
              business: number | { id: number };
              expense: number | { id: number };
          }
        | [business: number | { id: number }, expense: number | { id: number }],
    options?: RouteQueryOptions,
): RouteDefinition<'get'> => ({
    url: edit.url(args, options),
    method: 'get',
});

edit.definition = {
    methods: ['get', 'head'],
    url: '/b/{business}/expenses/{expense}/correct',
} satisfies RouteDefinition<['get', 'head']>;

/**
 * @see \App\Http\Controllers\ExpenseController::edit
 * @see app/Http/Controllers/ExpenseController.php:38
 * @route '/b/{business}/expenses/{expense}/correct'
 */
edit.url = (
    args:
        | {
              business: number | { id: number };
              expense: number | { id: number };
          }
        | [business: number | { id: number }, expense: number | { id: number }],
    options?: RouteQueryOptions,
) => {
    if (Array.isArray(args)) {
        args = {
            business: args[0],
            expense: args[1],
        };
    }

    args = applyUrlDefaults(args);

    const parsedArgs = {
        business:
            typeof args.business === 'object'
                ? args.business.id
                : args.business,
        expense:
            typeof args.expense === 'object' ? args.expense.id : args.expense,
    };

    return (
        edit.definition.url
            .replace('{business}', parsedArgs.business.toString())
            .replace('{expense}', parsedArgs.expense.toString())
            .replace(/\/+$/, '') + queryParams(options)
    );
};

/**
 * @see \App\Http\Controllers\ExpenseController::edit
 * @see app/Http/Controllers/ExpenseController.php:38
 * @route '/b/{business}/expenses/{expense}/correct'
 */
edit.get = (
    args:
        | {
              business: number | { id: number };
              expense: number | { id: number };
          }
        | [business: number | { id: number }, expense: number | { id: number }],
    options?: RouteQueryOptions,
): RouteDefinition<'get'> => ({
    url: edit.url(args, options),
    method: 'get',
});

/**
 * @see \App\Http\Controllers\ExpenseController::edit
 * @see app/Http/Controllers/ExpenseController.php:38
 * @route '/b/{business}/expenses/{expense}/correct'
 */
edit.head = (
    args:
        | {
              business: number | { id: number };
              expense: number | { id: number };
          }
        | [business: number | { id: number }, expense: number | { id: number }],
    options?: RouteQueryOptions,
): RouteDefinition<'head'> => ({
    url: edit.url(args, options),
    method: 'head',
});

/**
 * @see \App\Http\Controllers\ExpenseController::edit
 * @see app/Http/Controllers/ExpenseController.php:38
 * @route '/b/{business}/expenses/{expense}/correct'
 */
const editForm = (
    args:
        | {
              business: number | { id: number };
              expense: number | { id: number };
          }
        | [business: number | { id: number }, expense: number | { id: number }],
    options?: RouteQueryOptions,
): RouteFormDefinition<'get'> => ({
    action: edit.url(args, options),
    method: 'get',
});

/**
 * @see \App\Http\Controllers\ExpenseController::edit
 * @see app/Http/Controllers/ExpenseController.php:38
 * @route '/b/{business}/expenses/{expense}/correct'
 */
editForm.get = (
    args:
        | {
              business: number | { id: number };
              expense: number | { id: number };
          }
        | [business: number | { id: number }, expense: number | { id: number }],
    options?: RouteQueryOptions,
): RouteFormDefinition<'get'> => ({
    action: edit.url(args, options),
    method: 'get',
});

/**
 * @see \App\Http\Controllers\ExpenseController::edit
 * @see app/Http/Controllers/ExpenseController.php:38
 * @route '/b/{business}/expenses/{expense}/correct'
 */
editForm.head = (
    args:
        | {
              business: number | { id: number };
              expense: number | { id: number };
          }
        | [business: number | { id: number }, expense: number | { id: number }],
    options?: RouteQueryOptions,
): RouteFormDefinition<'get'> => ({
    action: edit.url(args, {
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'HEAD',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        },
    }),
    method: 'get',
});

edit.form = editForm;

/**
 * @see \App\Http\Controllers\ExpenseController::update
 * @see app/Http/Controllers/ExpenseController.php:45
 * @route '/b/{business}/expenses/{expense}/correct'
 */
export const update = (
    args:
        | {
              business: number | { id: number };
              expense: number | { id: number };
          }
        | [business: number | { id: number }, expense: number | { id: number }],
    options?: RouteQueryOptions,
): RouteDefinition<'post'> => ({
    url: update.url(args, options),
    method: 'post',
});

update.definition = {
    methods: ['post'],
    url: '/b/{business}/expenses/{expense}/correct',
} satisfies RouteDefinition<['post']>;

/**
 * @see \App\Http\Controllers\ExpenseController::update
 * @see app/Http/Controllers/ExpenseController.php:45
 * @route '/b/{business}/expenses/{expense}/correct'
 */
update.url = (
    args:
        | {
              business: number | { id: number };
              expense: number | { id: number };
          }
        | [business: number | { id: number }, expense: number | { id: number }],
    options?: RouteQueryOptions,
) => {
    if (Array.isArray(args)) {
        args = {
            business: args[0],
            expense: args[1],
        };
    }

    args = applyUrlDefaults(args);

    const parsedArgs = {
        business:
            typeof args.business === 'object'
                ? args.business.id
                : args.business,
        expense:
            typeof args.expense === 'object' ? args.expense.id : args.expense,
    };

    return (
        update.definition.url
            .replace('{business}', parsedArgs.business.toString())
            .replace('{expense}', parsedArgs.expense.toString())
            .replace(/\/+$/, '') + queryParams(options)
    );
};

/**
 * @see \App\Http\Controllers\ExpenseController::update
 * @see app/Http/Controllers/ExpenseController.php:45
 * @route '/b/{business}/expenses/{expense}/correct'
 */
update.post = (
    args:
        | {
              business: number | { id: number };
              expense: number | { id: number };
          }
        | [business: number | { id: number }, expense: number | { id: number }],
    options?: RouteQueryOptions,
): RouteDefinition<'post'> => ({
    url: update.url(args, options),
    method: 'post',
});

/**
 * @see \App\Http\Controllers\ExpenseController::update
 * @see app/Http/Controllers/ExpenseController.php:45
 * @route '/b/{business}/expenses/{expense}/correct'
 */
const updateForm = (
    args:
        | {
              business: number | { id: number };
              expense: number | { id: number };
          }
        | [business: number | { id: number }, expense: number | { id: number }],
    options?: RouteQueryOptions,
): RouteFormDefinition<'post'> => ({
    action: update.url(args, options),
    method: 'post',
});

/**
 * @see \App\Http\Controllers\ExpenseController::update
 * @see app/Http/Controllers/ExpenseController.php:45
 * @route '/b/{business}/expenses/{expense}/correct'
 */
updateForm.post = (
    args:
        | {
              business: number | { id: number };
              expense: number | { id: number };
          }
        | [business: number | { id: number }, expense: number | { id: number }],
    options?: RouteQueryOptions,
): RouteFormDefinition<'post'> => ({
    action: update.url(args, options),
    method: 'post',
});

update.form = updateForm;

/**
 * @see \App\Http\Controllers\ExpenseController::voidMethod
 * @see app/Http/Controllers/ExpenseController.php:56
 * @route '/b/{business}/expenses/{expense}/void'
 */
export const voidMethod = (
    args:
        | {
              business: number | { id: number };
              expense: number | { id: number };
          }
        | [business: number | { id: number }, expense: number | { id: number }],
    options?: RouteQueryOptions,
): RouteDefinition<'post'> => ({
    url: voidMethod.url(args, options),
    method: 'post',
});

voidMethod.definition = {
    methods: ['post'],
    url: '/b/{business}/expenses/{expense}/void',
} satisfies RouteDefinition<['post']>;

/**
 * @see \App\Http\Controllers\ExpenseController::voidMethod
 * @see app/Http/Controllers/ExpenseController.php:56
 * @route '/b/{business}/expenses/{expense}/void'
 */
voidMethod.url = (
    args:
        | {
              business: number | { id: number };
              expense: number | { id: number };
          }
        | [business: number | { id: number }, expense: number | { id: number }],
    options?: RouteQueryOptions,
) => {
    if (Array.isArray(args)) {
        args = {
            business: args[0],
            expense: args[1],
        };
    }

    args = applyUrlDefaults(args);

    const parsedArgs = {
        business:
            typeof args.business === 'object'
                ? args.business.id
                : args.business,
        expense:
            typeof args.expense === 'object' ? args.expense.id : args.expense,
    };

    return (
        voidMethod.definition.url
            .replace('{business}', parsedArgs.business.toString())
            .replace('{expense}', parsedArgs.expense.toString())
            .replace(/\/+$/, '') + queryParams(options)
    );
};

/**
 * @see \App\Http\Controllers\ExpenseController::voidMethod
 * @see app/Http/Controllers/ExpenseController.php:56
 * @route '/b/{business}/expenses/{expense}/void'
 */
voidMethod.post = (
    args:
        | {
              business: number | { id: number };
              expense: number | { id: number };
          }
        | [business: number | { id: number }, expense: number | { id: number }],
    options?: RouteQueryOptions,
): RouteDefinition<'post'> => ({
    url: voidMethod.url(args, options),
    method: 'post',
});

/**
 * @see \App\Http\Controllers\ExpenseController::voidMethod
 * @see app/Http/Controllers/ExpenseController.php:56
 * @route '/b/{business}/expenses/{expense}/void'
 */
const voidMethodForm = (
    args:
        | {
              business: number | { id: number };
              expense: number | { id: number };
          }
        | [business: number | { id: number }, expense: number | { id: number }],
    options?: RouteQueryOptions,
): RouteFormDefinition<'post'> => ({
    action: voidMethod.url(args, options),
    method: 'post',
});

/**
 * @see \App\Http\Controllers\ExpenseController::voidMethod
 * @see app/Http/Controllers/ExpenseController.php:56
 * @route '/b/{business}/expenses/{expense}/void'
 */
voidMethodForm.post = (
    args:
        | {
              business: number | { id: number };
              expense: number | { id: number };
          }
        | [business: number | { id: number }, expense: number | { id: number }],
    options?: RouteQueryOptions,
): RouteFormDefinition<'post'> => ({
    action: voidMethod.url(args, options),
    method: 'post',
});

voidMethod.form = voidMethodForm;

const expenses = {
    create: Object.assign(create, create),
    store: Object.assign(store, store),
    edit: Object.assign(edit, edit),
    update: Object.assign(update, update),
    void: Object.assign(voidMethod, voidMethod),
};

export default expenses;
