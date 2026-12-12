import {
    queryParams,
    type RouteQueryOptions,
    type RouteDefinition,
    type RouteFormDefinition,
    applyUrlDefaults,
} from './../../wayfinder';
/**
 * @see \App\Http\Controllers\IncomeController::create
 * @see app/Http/Controllers/IncomeController.php:25
 * @route '/b/{business}/incomes/create'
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
    url: '/b/{business}/incomes/create',
} satisfies RouteDefinition<['get', 'head']>;

/**
 * @see \App\Http\Controllers\IncomeController::create
 * @see app/Http/Controllers/IncomeController.php:25
 * @route '/b/{business}/incomes/create'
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
 * @see \App\Http\Controllers\IncomeController::create
 * @see app/Http/Controllers/IncomeController.php:25
 * @route '/b/{business}/incomes/create'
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
 * @see \App\Http\Controllers\IncomeController::create
 * @see app/Http/Controllers/IncomeController.php:25
 * @route '/b/{business}/incomes/create'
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
 * @see \App\Http\Controllers\IncomeController::create
 * @see app/Http/Controllers/IncomeController.php:25
 * @route '/b/{business}/incomes/create'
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
 * @see \App\Http\Controllers\IncomeController::create
 * @see app/Http/Controllers/IncomeController.php:25
 * @route '/b/{business}/incomes/create'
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
 * @see \App\Http\Controllers\IncomeController::create
 * @see app/Http/Controllers/IncomeController.php:25
 * @route '/b/{business}/incomes/create'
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
 * @see \App\Http\Controllers\IncomeController::store
 * @see app/Http/Controllers/IncomeController.php:36
 * @route '/b/{business}/incomes'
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
    url: '/b/{business}/incomes',
} satisfies RouteDefinition<['post']>;

/**
 * @see \App\Http\Controllers\IncomeController::store
 * @see app/Http/Controllers/IncomeController.php:36
 * @route '/b/{business}/incomes'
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
 * @see \App\Http\Controllers\IncomeController::store
 * @see app/Http/Controllers/IncomeController.php:36
 * @route '/b/{business}/incomes'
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
 * @see \App\Http\Controllers\IncomeController::store
 * @see app/Http/Controllers/IncomeController.php:36
 * @route '/b/{business}/incomes'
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
 * @see \App\Http\Controllers\IncomeController::store
 * @see app/Http/Controllers/IncomeController.php:36
 * @route '/b/{business}/incomes'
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
 * @see \App\Http\Controllers\IncomeController::edit
 * @see app/Http/Controllers/IncomeController.php:46
 * @route '/b/{business}/incomes/{income}/correct'
 */
export const edit = (
    args:
        | { business: number | { id: number }; income: number | { id: number } }
        | [business: number | { id: number }, income: number | { id: number }],
    options?: RouteQueryOptions,
): RouteDefinition<'get'> => ({
    url: edit.url(args, options),
    method: 'get',
});

edit.definition = {
    methods: ['get', 'head'],
    url: '/b/{business}/incomes/{income}/correct',
} satisfies RouteDefinition<['get', 'head']>;

/**
 * @see \App\Http\Controllers\IncomeController::edit
 * @see app/Http/Controllers/IncomeController.php:46
 * @route '/b/{business}/incomes/{income}/correct'
 */
edit.url = (
    args:
        | { business: number | { id: number }; income: number | { id: number } }
        | [business: number | { id: number }, income: number | { id: number }],
    options?: RouteQueryOptions,
) => {
    if (Array.isArray(args)) {
        args = {
            business: args[0],
            income: args[1],
        };
    }

    args = applyUrlDefaults(args);

    const parsedArgs = {
        business:
            typeof args.business === 'object'
                ? args.business.id
                : args.business,
        income: typeof args.income === 'object' ? args.income.id : args.income,
    };

    return (
        edit.definition.url
            .replace('{business}', parsedArgs.business.toString())
            .replace('{income}', parsedArgs.income.toString())
            .replace(/\/+$/, '') + queryParams(options)
    );
};

/**
 * @see \App\Http\Controllers\IncomeController::edit
 * @see app/Http/Controllers/IncomeController.php:46
 * @route '/b/{business}/incomes/{income}/correct'
 */
edit.get = (
    args:
        | { business: number | { id: number }; income: number | { id: number } }
        | [business: number | { id: number }, income: number | { id: number }],
    options?: RouteQueryOptions,
): RouteDefinition<'get'> => ({
    url: edit.url(args, options),
    method: 'get',
});

/**
 * @see \App\Http\Controllers\IncomeController::edit
 * @see app/Http/Controllers/IncomeController.php:46
 * @route '/b/{business}/incomes/{income}/correct'
 */
edit.head = (
    args:
        | { business: number | { id: number }; income: number | { id: number } }
        | [business: number | { id: number }, income: number | { id: number }],
    options?: RouteQueryOptions,
): RouteDefinition<'head'> => ({
    url: edit.url(args, options),
    method: 'head',
});

/**
 * @see \App\Http\Controllers\IncomeController::edit
 * @see app/Http/Controllers/IncomeController.php:46
 * @route '/b/{business}/incomes/{income}/correct'
 */
const editForm = (
    args:
        | { business: number | { id: number }; income: number | { id: number } }
        | [business: number | { id: number }, income: number | { id: number }],
    options?: RouteQueryOptions,
): RouteFormDefinition<'get'> => ({
    action: edit.url(args, options),
    method: 'get',
});

/**
 * @see \App\Http\Controllers\IncomeController::edit
 * @see app/Http/Controllers/IncomeController.php:46
 * @route '/b/{business}/incomes/{income}/correct'
 */
editForm.get = (
    args:
        | { business: number | { id: number }; income: number | { id: number } }
        | [business: number | { id: number }, income: number | { id: number }],
    options?: RouteQueryOptions,
): RouteFormDefinition<'get'> => ({
    action: edit.url(args, options),
    method: 'get',
});

/**
 * @see \App\Http\Controllers\IncomeController::edit
 * @see app/Http/Controllers/IncomeController.php:46
 * @route '/b/{business}/incomes/{income}/correct'
 */
editForm.head = (
    args:
        | { business: number | { id: number }; income: number | { id: number } }
        | [business: number | { id: number }, income: number | { id: number }],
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
 * @see \App\Http\Controllers\IncomeController::update
 * @see app/Http/Controllers/IncomeController.php:57
 * @route '/b/{business}/incomes/{income}/correct'
 */
export const update = (
    args:
        | { business: number | { id: number }; income: number | { id: number } }
        | [business: number | { id: number }, income: number | { id: number }],
    options?: RouteQueryOptions,
): RouteDefinition<'post'> => ({
    url: update.url(args, options),
    method: 'post',
});

update.definition = {
    methods: ['post'],
    url: '/b/{business}/incomes/{income}/correct',
} satisfies RouteDefinition<['post']>;

/**
 * @see \App\Http\Controllers\IncomeController::update
 * @see app/Http/Controllers/IncomeController.php:57
 * @route '/b/{business}/incomes/{income}/correct'
 */
update.url = (
    args:
        | { business: number | { id: number }; income: number | { id: number } }
        | [business: number | { id: number }, income: number | { id: number }],
    options?: RouteQueryOptions,
) => {
    if (Array.isArray(args)) {
        args = {
            business: args[0],
            income: args[1],
        };
    }

    args = applyUrlDefaults(args);

    const parsedArgs = {
        business:
            typeof args.business === 'object'
                ? args.business.id
                : args.business,
        income: typeof args.income === 'object' ? args.income.id : args.income,
    };

    return (
        update.definition.url
            .replace('{business}', parsedArgs.business.toString())
            .replace('{income}', parsedArgs.income.toString())
            .replace(/\/+$/, '') + queryParams(options)
    );
};

/**
 * @see \App\Http\Controllers\IncomeController::update
 * @see app/Http/Controllers/IncomeController.php:57
 * @route '/b/{business}/incomes/{income}/correct'
 */
update.post = (
    args:
        | { business: number | { id: number }; income: number | { id: number } }
        | [business: number | { id: number }, income: number | { id: number }],
    options?: RouteQueryOptions,
): RouteDefinition<'post'> => ({
    url: update.url(args, options),
    method: 'post',
});

/**
 * @see \App\Http\Controllers\IncomeController::update
 * @see app/Http/Controllers/IncomeController.php:57
 * @route '/b/{business}/incomes/{income}/correct'
 */
const updateForm = (
    args:
        | { business: number | { id: number }; income: number | { id: number } }
        | [business: number | { id: number }, income: number | { id: number }],
    options?: RouteQueryOptions,
): RouteFormDefinition<'post'> => ({
    action: update.url(args, options),
    method: 'post',
});

/**
 * @see \App\Http\Controllers\IncomeController::update
 * @see app/Http/Controllers/IncomeController.php:57
 * @route '/b/{business}/incomes/{income}/correct'
 */
updateForm.post = (
    args:
        | { business: number | { id: number }; income: number | { id: number } }
        | [business: number | { id: number }, income: number | { id: number }],
    options?: RouteQueryOptions,
): RouteFormDefinition<'post'> => ({
    action: update.url(args, options),
    method: 'post',
});

update.form = updateForm;

/**
 * @see \App\Http\Controllers\IncomeController::voidMethod
 * @see app/Http/Controllers/IncomeController.php:71
 * @route '/b/{business}/incomes/{income}/void'
 */
export const voidMethod = (
    args:
        | { business: number | { id: number }; income: number | { id: number } }
        | [business: number | { id: number }, income: number | { id: number }],
    options?: RouteQueryOptions,
): RouteDefinition<'post'> => ({
    url: voidMethod.url(args, options),
    method: 'post',
});

voidMethod.definition = {
    methods: ['post'],
    url: '/b/{business}/incomes/{income}/void',
} satisfies RouteDefinition<['post']>;

/**
 * @see \App\Http\Controllers\IncomeController::voidMethod
 * @see app/Http/Controllers/IncomeController.php:71
 * @route '/b/{business}/incomes/{income}/void'
 */
voidMethod.url = (
    args:
        | { business: number | { id: number }; income: number | { id: number } }
        | [business: number | { id: number }, income: number | { id: number }],
    options?: RouteQueryOptions,
) => {
    if (Array.isArray(args)) {
        args = {
            business: args[0],
            income: args[1],
        };
    }

    args = applyUrlDefaults(args);

    const parsedArgs = {
        business:
            typeof args.business === 'object'
                ? args.business.id
                : args.business,
        income: typeof args.income === 'object' ? args.income.id : args.income,
    };

    return (
        voidMethod.definition.url
            .replace('{business}', parsedArgs.business.toString())
            .replace('{income}', parsedArgs.income.toString())
            .replace(/\/+$/, '') + queryParams(options)
    );
};

/**
 * @see \App\Http\Controllers\IncomeController::voidMethod
 * @see app/Http/Controllers/IncomeController.php:71
 * @route '/b/{business}/incomes/{income}/void'
 */
voidMethod.post = (
    args:
        | { business: number | { id: number }; income: number | { id: number } }
        | [business: number | { id: number }, income: number | { id: number }],
    options?: RouteQueryOptions,
): RouteDefinition<'post'> => ({
    url: voidMethod.url(args, options),
    method: 'post',
});

/**
 * @see \App\Http\Controllers\IncomeController::voidMethod
 * @see app/Http/Controllers/IncomeController.php:71
 * @route '/b/{business}/incomes/{income}/void'
 */
const voidMethodForm = (
    args:
        | { business: number | { id: number }; income: number | { id: number } }
        | [business: number | { id: number }, income: number | { id: number }],
    options?: RouteQueryOptions,
): RouteFormDefinition<'post'> => ({
    action: voidMethod.url(args, options),
    method: 'post',
});

/**
 * @see \App\Http\Controllers\IncomeController::voidMethod
 * @see app/Http/Controllers/IncomeController.php:71
 * @route '/b/{business}/incomes/{income}/void'
 */
voidMethodForm.post = (
    args:
        | { business: number | { id: number }; income: number | { id: number } }
        | [business: number | { id: number }, income: number | { id: number }],
    options?: RouteQueryOptions,
): RouteFormDefinition<'post'> => ({
    action: voidMethod.url(args, options),
    method: 'post',
});

voidMethod.form = voidMethodForm;

const incomes = {
    create: Object.assign(create, create),
    store: Object.assign(store, store),
    edit: Object.assign(edit, edit),
    update: Object.assign(update, update),
    void: Object.assign(voidMethod, voidMethod),
};

export default incomes;
