import {
    queryParams,
    type RouteQueryOptions,
    type RouteDefinition,
    type RouteFormDefinition,
    applyUrlDefaults,
} from './../../wayfinder';
/**
 * @see \App\Http\Controllers\StaffController::index
 * @see app/Http/Controllers/StaffController.php:34
 * @route '/b/{business}/staff'
 */
export const index = (
    args:
        | { business: number | { id: number } }
        | [business: number | { id: number }]
        | number
        | { id: number },
    options?: RouteQueryOptions,
): RouteDefinition<'get'> => ({
    url: index.url(args, options),
    method: 'get',
});

index.definition = {
    methods: ['get', 'head'],
    url: '/b/{business}/staff',
} satisfies RouteDefinition<['get', 'head']>;

/**
 * @see \App\Http\Controllers\StaffController::index
 * @see app/Http/Controllers/StaffController.php:34
 * @route '/b/{business}/staff'
 */
index.url = (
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
        index.definition.url
            .replace('{business}', parsedArgs.business.toString())
            .replace(/\/+$/, '') + queryParams(options)
    );
};

/**
 * @see \App\Http\Controllers\StaffController::index
 * @see app/Http/Controllers/StaffController.php:34
 * @route '/b/{business}/staff'
 */
index.get = (
    args:
        | { business: number | { id: number } }
        | [business: number | { id: number }]
        | number
        | { id: number },
    options?: RouteQueryOptions,
): RouteDefinition<'get'> => ({
    url: index.url(args, options),
    method: 'get',
});

/**
 * @see \App\Http\Controllers\StaffController::index
 * @see app/Http/Controllers/StaffController.php:34
 * @route '/b/{business}/staff'
 */
index.head = (
    args:
        | { business: number | { id: number } }
        | [business: number | { id: number }]
        | number
        | { id: number },
    options?: RouteQueryOptions,
): RouteDefinition<'head'> => ({
    url: index.url(args, options),
    method: 'head',
});

/**
 * @see \App\Http\Controllers\StaffController::index
 * @see app/Http/Controllers/StaffController.php:34
 * @route '/b/{business}/staff'
 */
const indexForm = (
    args:
        | { business: number | { id: number } }
        | [business: number | { id: number }]
        | number
        | { id: number },
    options?: RouteQueryOptions,
): RouteFormDefinition<'get'> => ({
    action: index.url(args, options),
    method: 'get',
});

/**
 * @see \App\Http\Controllers\StaffController::index
 * @see app/Http/Controllers/StaffController.php:34
 * @route '/b/{business}/staff'
 */
indexForm.get = (
    args:
        | { business: number | { id: number } }
        | [business: number | { id: number }]
        | number
        | { id: number },
    options?: RouteQueryOptions,
): RouteFormDefinition<'get'> => ({
    action: index.url(args, options),
    method: 'get',
});

/**
 * @see \App\Http\Controllers\StaffController::index
 * @see app/Http/Controllers/StaffController.php:34
 * @route '/b/{business}/staff'
 */
indexForm.head = (
    args:
        | { business: number | { id: number } }
        | [business: number | { id: number }]
        | number
        | { id: number },
    options?: RouteQueryOptions,
): RouteFormDefinition<'get'> => ({
    action: index.url(args, {
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'HEAD',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        },
    }),
    method: 'get',
});

index.form = indexForm;

/**
 * @see \App\Http\Controllers\StaffController::create
 * @see app/Http/Controllers/StaffController.php:61
 * @route '/b/{business}/staff/create'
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
    url: '/b/{business}/staff/create',
} satisfies RouteDefinition<['get', 'head']>;

/**
 * @see \App\Http\Controllers\StaffController::create
 * @see app/Http/Controllers/StaffController.php:61
 * @route '/b/{business}/staff/create'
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
 * @see \App\Http\Controllers\StaffController::create
 * @see app/Http/Controllers/StaffController.php:61
 * @route '/b/{business}/staff/create'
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
 * @see \App\Http\Controllers\StaffController::create
 * @see app/Http/Controllers/StaffController.php:61
 * @route '/b/{business}/staff/create'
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
 * @see \App\Http\Controllers\StaffController::create
 * @see app/Http/Controllers/StaffController.php:61
 * @route '/b/{business}/staff/create'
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
 * @see \App\Http\Controllers\StaffController::create
 * @see app/Http/Controllers/StaffController.php:61
 * @route '/b/{business}/staff/create'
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
 * @see \App\Http\Controllers\StaffController::create
 * @see app/Http/Controllers/StaffController.php:61
 * @route '/b/{business}/staff/create'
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
 * @see \App\Http\Controllers\StaffController::store
 * @see app/Http/Controllers/StaffController.php:66
 * @route '/b/{business}/staff'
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
    url: '/b/{business}/staff',
} satisfies RouteDefinition<['post']>;

/**
 * @see \App\Http\Controllers\StaffController::store
 * @see app/Http/Controllers/StaffController.php:66
 * @route '/b/{business}/staff'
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
 * @see \App\Http\Controllers\StaffController::store
 * @see app/Http/Controllers/StaffController.php:66
 * @route '/b/{business}/staff'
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
 * @see \App\Http\Controllers\StaffController::store
 * @see app/Http/Controllers/StaffController.php:66
 * @route '/b/{business}/staff'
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
 * @see \App\Http\Controllers\StaffController::store
 * @see app/Http/Controllers/StaffController.php:66
 * @route '/b/{business}/staff'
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
 * @see \App\Http\Controllers\StaffController::show
 * @see app/Http/Controllers/StaffController.php:90
 * @route '/b/{business}/staff/{staff}'
 */
export const show = (
    args:
        | { business: number | { id: number }; staff: number | { id: number } }
        | [business: number | { id: number }, staff: number | { id: number }],
    options?: RouteQueryOptions,
): RouteDefinition<'get'> => ({
    url: show.url(args, options),
    method: 'get',
});

show.definition = {
    methods: ['get', 'head'],
    url: '/b/{business}/staff/{staff}',
} satisfies RouteDefinition<['get', 'head']>;

/**
 * @see \App\Http\Controllers\StaffController::show
 * @see app/Http/Controllers/StaffController.php:90
 * @route '/b/{business}/staff/{staff}'
 */
show.url = (
    args:
        | { business: number | { id: number }; staff: number | { id: number } }
        | [business: number | { id: number }, staff: number | { id: number }],
    options?: RouteQueryOptions,
) => {
    if (Array.isArray(args)) {
        args = {
            business: args[0],
            staff: args[1],
        };
    }

    args = applyUrlDefaults(args);

    const parsedArgs = {
        business:
            typeof args.business === 'object'
                ? args.business.id
                : args.business,
        staff: typeof args.staff === 'object' ? args.staff.id : args.staff,
    };

    return (
        show.definition.url
            .replace('{business}', parsedArgs.business.toString())
            .replace('{staff}', parsedArgs.staff.toString())
            .replace(/\/+$/, '') + queryParams(options)
    );
};

/**
 * @see \App\Http\Controllers\StaffController::show
 * @see app/Http/Controllers/StaffController.php:90
 * @route '/b/{business}/staff/{staff}'
 */
show.get = (
    args:
        | { business: number | { id: number }; staff: number | { id: number } }
        | [business: number | { id: number }, staff: number | { id: number }],
    options?: RouteQueryOptions,
): RouteDefinition<'get'> => ({
    url: show.url(args, options),
    method: 'get',
});

/**
 * @see \App\Http\Controllers\StaffController::show
 * @see app/Http/Controllers/StaffController.php:90
 * @route '/b/{business}/staff/{staff}'
 */
show.head = (
    args:
        | { business: number | { id: number }; staff: number | { id: number } }
        | [business: number | { id: number }, staff: number | { id: number }],
    options?: RouteQueryOptions,
): RouteDefinition<'head'> => ({
    url: show.url(args, options),
    method: 'head',
});

/**
 * @see \App\Http\Controllers\StaffController::show
 * @see app/Http/Controllers/StaffController.php:90
 * @route '/b/{business}/staff/{staff}'
 */
const showForm = (
    args:
        | { business: number | { id: number }; staff: number | { id: number } }
        | [business: number | { id: number }, staff: number | { id: number }],
    options?: RouteQueryOptions,
): RouteFormDefinition<'get'> => ({
    action: show.url(args, options),
    method: 'get',
});

/**
 * @see \App\Http\Controllers\StaffController::show
 * @see app/Http/Controllers/StaffController.php:90
 * @route '/b/{business}/staff/{staff}'
 */
showForm.get = (
    args:
        | { business: number | { id: number }; staff: number | { id: number } }
        | [business: number | { id: number }, staff: number | { id: number }],
    options?: RouteQueryOptions,
): RouteFormDefinition<'get'> => ({
    action: show.url(args, options),
    method: 'get',
});

/**
 * @see \App\Http\Controllers\StaffController::show
 * @see app/Http/Controllers/StaffController.php:90
 * @route '/b/{business}/staff/{staff}'
 */
showForm.head = (
    args:
        | { business: number | { id: number }; staff: number | { id: number } }
        | [business: number | { id: number }, staff: number | { id: number }],
    options?: RouteQueryOptions,
): RouteFormDefinition<'get'> => ({
    action: show.url(args, {
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'HEAD',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        },
    }),
    method: 'get',
});

show.form = showForm;

/**
 * @see \App\Http\Controllers\StaffController::edit
 * @see app/Http/Controllers/StaffController.php:105
 * @route '/b/{business}/staff/{staff}/edit'
 */
export const edit = (
    args:
        | { business: number | { id: number }; staff: number | { id: number } }
        | [business: number | { id: number }, staff: number | { id: number }],
    options?: RouteQueryOptions,
): RouteDefinition<'get'> => ({
    url: edit.url(args, options),
    method: 'get',
});

edit.definition = {
    methods: ['get', 'head'],
    url: '/b/{business}/staff/{staff}/edit',
} satisfies RouteDefinition<['get', 'head']>;

/**
 * @see \App\Http\Controllers\StaffController::edit
 * @see app/Http/Controllers/StaffController.php:105
 * @route '/b/{business}/staff/{staff}/edit'
 */
edit.url = (
    args:
        | { business: number | { id: number }; staff: number | { id: number } }
        | [business: number | { id: number }, staff: number | { id: number }],
    options?: RouteQueryOptions,
) => {
    if (Array.isArray(args)) {
        args = {
            business: args[0],
            staff: args[1],
        };
    }

    args = applyUrlDefaults(args);

    const parsedArgs = {
        business:
            typeof args.business === 'object'
                ? args.business.id
                : args.business,
        staff: typeof args.staff === 'object' ? args.staff.id : args.staff,
    };

    return (
        edit.definition.url
            .replace('{business}', parsedArgs.business.toString())
            .replace('{staff}', parsedArgs.staff.toString())
            .replace(/\/+$/, '') + queryParams(options)
    );
};

/**
 * @see \App\Http\Controllers\StaffController::edit
 * @see app/Http/Controllers/StaffController.php:105
 * @route '/b/{business}/staff/{staff}/edit'
 */
edit.get = (
    args:
        | { business: number | { id: number }; staff: number | { id: number } }
        | [business: number | { id: number }, staff: number | { id: number }],
    options?: RouteQueryOptions,
): RouteDefinition<'get'> => ({
    url: edit.url(args, options),
    method: 'get',
});

/**
 * @see \App\Http\Controllers\StaffController::edit
 * @see app/Http/Controllers/StaffController.php:105
 * @route '/b/{business}/staff/{staff}/edit'
 */
edit.head = (
    args:
        | { business: number | { id: number }; staff: number | { id: number } }
        | [business: number | { id: number }, staff: number | { id: number }],
    options?: RouteQueryOptions,
): RouteDefinition<'head'> => ({
    url: edit.url(args, options),
    method: 'head',
});

/**
 * @see \App\Http\Controllers\StaffController::edit
 * @see app/Http/Controllers/StaffController.php:105
 * @route '/b/{business}/staff/{staff}/edit'
 */
const editForm = (
    args:
        | { business: number | { id: number }; staff: number | { id: number } }
        | [business: number | { id: number }, staff: number | { id: number }],
    options?: RouteQueryOptions,
): RouteFormDefinition<'get'> => ({
    action: edit.url(args, options),
    method: 'get',
});

/**
 * @see \App\Http\Controllers\StaffController::edit
 * @see app/Http/Controllers/StaffController.php:105
 * @route '/b/{business}/staff/{staff}/edit'
 */
editForm.get = (
    args:
        | { business: number | { id: number }; staff: number | { id: number } }
        | [business: number | { id: number }, staff: number | { id: number }],
    options?: RouteQueryOptions,
): RouteFormDefinition<'get'> => ({
    action: edit.url(args, options),
    method: 'get',
});

/**
 * @see \App\Http\Controllers\StaffController::edit
 * @see app/Http/Controllers/StaffController.php:105
 * @route '/b/{business}/staff/{staff}/edit'
 */
editForm.head = (
    args:
        | { business: number | { id: number }; staff: number | { id: number } }
        | [business: number | { id: number }, staff: number | { id: number }],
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
 * @see \App\Http\Controllers\StaffController::update
 * @see app/Http/Controllers/StaffController.php:123
 * @route '/b/{business}/staff/{staff}'
 */
export const update = (
    args:
        | { business: number | { id: number }; staff: number | { id: number } }
        | [business: number | { id: number }, staff: number | { id: number }],
    options?: RouteQueryOptions,
): RouteDefinition<'post'> => ({
    url: update.url(args, options),
    method: 'post',
});

update.definition = {
    methods: ['post'],
    url: '/b/{business}/staff/{staff}',
} satisfies RouteDefinition<['post']>;

/**
 * @see \App\Http\Controllers\StaffController::update
 * @see app/Http/Controllers/StaffController.php:123
 * @route '/b/{business}/staff/{staff}'
 */
update.url = (
    args:
        | { business: number | { id: number }; staff: number | { id: number } }
        | [business: number | { id: number }, staff: number | { id: number }],
    options?: RouteQueryOptions,
) => {
    if (Array.isArray(args)) {
        args = {
            business: args[0],
            staff: args[1],
        };
    }

    args = applyUrlDefaults(args);

    const parsedArgs = {
        business:
            typeof args.business === 'object'
                ? args.business.id
                : args.business,
        staff: typeof args.staff === 'object' ? args.staff.id : args.staff,
    };

    return (
        update.definition.url
            .replace('{business}', parsedArgs.business.toString())
            .replace('{staff}', parsedArgs.staff.toString())
            .replace(/\/+$/, '') + queryParams(options)
    );
};

/**
 * @see \App\Http\Controllers\StaffController::update
 * @see app/Http/Controllers/StaffController.php:123
 * @route '/b/{business}/staff/{staff}'
 */
update.post = (
    args:
        | { business: number | { id: number }; staff: number | { id: number } }
        | [business: number | { id: number }, staff: number | { id: number }],
    options?: RouteQueryOptions,
): RouteDefinition<'post'> => ({
    url: update.url(args, options),
    method: 'post',
});

/**
 * @see \App\Http\Controllers\StaffController::update
 * @see app/Http/Controllers/StaffController.php:123
 * @route '/b/{business}/staff/{staff}'
 */
const updateForm = (
    args:
        | { business: number | { id: number }; staff: number | { id: number } }
        | [business: number | { id: number }, staff: number | { id: number }],
    options?: RouteQueryOptions,
): RouteFormDefinition<'post'> => ({
    action: update.url(args, options),
    method: 'post',
});

/**
 * @see \App\Http\Controllers\StaffController::update
 * @see app/Http/Controllers/StaffController.php:123
 * @route '/b/{business}/staff/{staff}'
 */
updateForm.post = (
    args:
        | { business: number | { id: number }; staff: number | { id: number } }
        | [business: number | { id: number }, staff: number | { id: number }],
    options?: RouteQueryOptions,
): RouteFormDefinition<'post'> => ({
    action: update.url(args, options),
    method: 'post',
});

update.form = updateForm;

/**
 * @see \App\Http\Controllers\StaffController::account
 * @see app/Http/Controllers/StaffController.php:166
 * @route '/b/{business}/staff/{staff}/account'
 */
export const account = (
    args:
        | { business: number | { id: number }; staff: number | { id: number } }
        | [business: number | { id: number }, staff: number | { id: number }],
    options?: RouteQueryOptions,
): RouteDefinition<'put'> => ({
    url: account.url(args, options),
    method: 'put',
});

account.definition = {
    methods: ['put'],
    url: '/b/{business}/staff/{staff}/account',
} satisfies RouteDefinition<['put']>;

/**
 * @see \App\Http\Controllers\StaffController::account
 * @see app/Http/Controllers/StaffController.php:166
 * @route '/b/{business}/staff/{staff}/account'
 */
account.url = (
    args:
        | { business: number | { id: number }; staff: number | { id: number } }
        | [business: number | { id: number }, staff: number | { id: number }],
    options?: RouteQueryOptions,
) => {
    if (Array.isArray(args)) {
        args = {
            business: args[0],
            staff: args[1],
        };
    }

    args = applyUrlDefaults(args);

    const parsedArgs = {
        business:
            typeof args.business === 'object'
                ? args.business.id
                : args.business,
        staff: typeof args.staff === 'object' ? args.staff.id : args.staff,
    };

    return (
        account.definition.url
            .replace('{business}', parsedArgs.business.toString())
            .replace('{staff}', parsedArgs.staff.toString())
            .replace(/\/+$/, '') + queryParams(options)
    );
};

/**
 * @see \App\Http\Controllers\StaffController::account
 * @see app/Http/Controllers/StaffController.php:166
 * @route '/b/{business}/staff/{staff}/account'
 */
account.put = (
    args:
        | { business: number | { id: number }; staff: number | { id: number } }
        | [business: number | { id: number }, staff: number | { id: number }],
    options?: RouteQueryOptions,
): RouteDefinition<'put'> => ({
    url: account.url(args, options),
    method: 'put',
});

/**
 * @see \App\Http\Controllers\StaffController::account
 * @see app/Http/Controllers/StaffController.php:166
 * @route '/b/{business}/staff/{staff}/account'
 */
const accountForm = (
    args:
        | { business: number | { id: number }; staff: number | { id: number } }
        | [business: number | { id: number }, staff: number | { id: number }],
    options?: RouteQueryOptions,
): RouteFormDefinition<'post'> => ({
    action: account.url(args, {
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'PUT',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        },
    }),
    method: 'post',
});

/**
 * @see \App\Http\Controllers\StaffController::account
 * @see app/Http/Controllers/StaffController.php:166
 * @route '/b/{business}/staff/{staff}/account'
 */
accountForm.put = (
    args:
        | { business: number | { id: number }; staff: number | { id: number } }
        | [business: number | { id: number }, staff: number | { id: number }],
    options?: RouteQueryOptions,
): RouteFormDefinition<'post'> => ({
    action: account.url(args, {
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'PUT',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        },
    }),
    method: 'post',
});

account.form = accountForm;

/**
 * @see \App\Http\Controllers\StaffController::attendance
 * @see app/Http/Controllers/StaffController.php:200
 * @route '/b/{business}/staff/{staff}/attendance'
 */
export const attendance = (
    args:
        | { business: number | { id: number }; staff: number | { id: number } }
        | [business: number | { id: number }, staff: number | { id: number }],
    options?: RouteQueryOptions,
): RouteDefinition<'post'> => ({
    url: attendance.url(args, options),
    method: 'post',
});

attendance.definition = {
    methods: ['post'],
    url: '/b/{business}/staff/{staff}/attendance',
} satisfies RouteDefinition<['post']>;

/**
 * @see \App\Http\Controllers\StaffController::attendance
 * @see app/Http/Controllers/StaffController.php:200
 * @route '/b/{business}/staff/{staff}/attendance'
 */
attendance.url = (
    args:
        | { business: number | { id: number }; staff: number | { id: number } }
        | [business: number | { id: number }, staff: number | { id: number }],
    options?: RouteQueryOptions,
) => {
    if (Array.isArray(args)) {
        args = {
            business: args[0],
            staff: args[1],
        };
    }

    args = applyUrlDefaults(args);

    const parsedArgs = {
        business:
            typeof args.business === 'object'
                ? args.business.id
                : args.business,
        staff: typeof args.staff === 'object' ? args.staff.id : args.staff,
    };

    return (
        attendance.definition.url
            .replace('{business}', parsedArgs.business.toString())
            .replace('{staff}', parsedArgs.staff.toString())
            .replace(/\/+$/, '') + queryParams(options)
    );
};

/**
 * @see \App\Http\Controllers\StaffController::attendance
 * @see app/Http/Controllers/StaffController.php:200
 * @route '/b/{business}/staff/{staff}/attendance'
 */
attendance.post = (
    args:
        | { business: number | { id: number }; staff: number | { id: number } }
        | [business: number | { id: number }, staff: number | { id: number }],
    options?: RouteQueryOptions,
): RouteDefinition<'post'> => ({
    url: attendance.url(args, options),
    method: 'post',
});

/**
 * @see \App\Http\Controllers\StaffController::attendance
 * @see app/Http/Controllers/StaffController.php:200
 * @route '/b/{business}/staff/{staff}/attendance'
 */
const attendanceForm = (
    args:
        | { business: number | { id: number }; staff: number | { id: number } }
        | [business: number | { id: number }, staff: number | { id: number }],
    options?: RouteQueryOptions,
): RouteFormDefinition<'post'> => ({
    action: attendance.url(args, options),
    method: 'post',
});

/**
 * @see \App\Http\Controllers\StaffController::attendance
 * @see app/Http/Controllers/StaffController.php:200
 * @route '/b/{business}/staff/{staff}/attendance'
 */
attendanceForm.post = (
    args:
        | { business: number | { id: number }; staff: number | { id: number } }
        | [business: number | { id: number }, staff: number | { id: number }],
    options?: RouteQueryOptions,
): RouteFormDefinition<'post'> => ({
    action: attendance.url(args, options),
    method: 'post',
});

attendance.form = attendanceForm;

const staff = {
    index: Object.assign(index, index),
    create: Object.assign(create, create),
    store: Object.assign(store, store),
    show: Object.assign(show, show),
    edit: Object.assign(edit, edit),
    update: Object.assign(update, update),
    account: Object.assign(account, account),
    attendance: Object.assign(attendance, attendance),
};

export default staff;
