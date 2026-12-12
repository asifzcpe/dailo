import {
    queryParams,
    type RouteQueryOptions,
    type RouteDefinition,
    type RouteFormDefinition,
    applyUrlDefaults,
} from './../../wayfinder';
/**
 * @see \App\Http\Controllers\ExpenseCategoryController::index
 * @see app/Http/Controllers/ExpenseCategoryController.php:16
 * @route '/b/{business}/categories'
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
    url: '/b/{business}/categories',
} satisfies RouteDefinition<['get', 'head']>;

/**
 * @see \App\Http\Controllers\ExpenseCategoryController::index
 * @see app/Http/Controllers/ExpenseCategoryController.php:16
 * @route '/b/{business}/categories'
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
 * @see \App\Http\Controllers\ExpenseCategoryController::index
 * @see app/Http/Controllers/ExpenseCategoryController.php:16
 * @route '/b/{business}/categories'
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
 * @see \App\Http\Controllers\ExpenseCategoryController::index
 * @see app/Http/Controllers/ExpenseCategoryController.php:16
 * @route '/b/{business}/categories'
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
 * @see \App\Http\Controllers\ExpenseCategoryController::index
 * @see app/Http/Controllers/ExpenseCategoryController.php:16
 * @route '/b/{business}/categories'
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
 * @see \App\Http\Controllers\ExpenseCategoryController::index
 * @see app/Http/Controllers/ExpenseCategoryController.php:16
 * @route '/b/{business}/categories'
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
 * @see \App\Http\Controllers\ExpenseCategoryController::index
 * @see app/Http/Controllers/ExpenseCategoryController.php:16
 * @route '/b/{business}/categories'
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
 * @see \App\Http\Controllers\ExpenseCategoryController::store
 * @see app/Http/Controllers/ExpenseCategoryController.php:25
 * @route '/b/{business}/categories'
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
    url: '/b/{business}/categories',
} satisfies RouteDefinition<['post']>;

/**
 * @see \App\Http\Controllers\ExpenseCategoryController::store
 * @see app/Http/Controllers/ExpenseCategoryController.php:25
 * @route '/b/{business}/categories'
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
 * @see \App\Http\Controllers\ExpenseCategoryController::store
 * @see app/Http/Controllers/ExpenseCategoryController.php:25
 * @route '/b/{business}/categories'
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
 * @see \App\Http\Controllers\ExpenseCategoryController::store
 * @see app/Http/Controllers/ExpenseCategoryController.php:25
 * @route '/b/{business}/categories'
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
 * @see \App\Http\Controllers\ExpenseCategoryController::store
 * @see app/Http/Controllers/ExpenseCategoryController.php:25
 * @route '/b/{business}/categories'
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
 * @see \App\Http\Controllers\ExpenseCategoryController::update
 * @see app/Http/Controllers/ExpenseCategoryController.php:40
 * @route '/b/{business}/categories/{expenseCategory}'
 */
export const update = (
    args:
        | {
              business: number | { id: number };
              expenseCategory: number | { id: number };
          }
        | [
              business: number | { id: number },
              expenseCategory: number | { id: number },
          ],
    options?: RouteQueryOptions,
): RouteDefinition<'put'> => ({
    url: update.url(args, options),
    method: 'put',
});

update.definition = {
    methods: ['put'],
    url: '/b/{business}/categories/{expenseCategory}',
} satisfies RouteDefinition<['put']>;

/**
 * @see \App\Http\Controllers\ExpenseCategoryController::update
 * @see app/Http/Controllers/ExpenseCategoryController.php:40
 * @route '/b/{business}/categories/{expenseCategory}'
 */
update.url = (
    args:
        | {
              business: number | { id: number };
              expenseCategory: number | { id: number };
          }
        | [
              business: number | { id: number },
              expenseCategory: number | { id: number },
          ],
    options?: RouteQueryOptions,
) => {
    if (Array.isArray(args)) {
        args = {
            business: args[0],
            expenseCategory: args[1],
        };
    }

    args = applyUrlDefaults(args);

    const parsedArgs = {
        business:
            typeof args.business === 'object'
                ? args.business.id
                : args.business,
        expenseCategory:
            typeof args.expenseCategory === 'object'
                ? args.expenseCategory.id
                : args.expenseCategory,
    };

    return (
        update.definition.url
            .replace('{business}', parsedArgs.business.toString())
            .replace('{expenseCategory}', parsedArgs.expenseCategory.toString())
            .replace(/\/+$/, '') + queryParams(options)
    );
};

/**
 * @see \App\Http\Controllers\ExpenseCategoryController::update
 * @see app/Http/Controllers/ExpenseCategoryController.php:40
 * @route '/b/{business}/categories/{expenseCategory}'
 */
update.put = (
    args:
        | {
              business: number | { id: number };
              expenseCategory: number | { id: number };
          }
        | [
              business: number | { id: number },
              expenseCategory: number | { id: number },
          ],
    options?: RouteQueryOptions,
): RouteDefinition<'put'> => ({
    url: update.url(args, options),
    method: 'put',
});

/**
 * @see \App\Http\Controllers\ExpenseCategoryController::update
 * @see app/Http/Controllers/ExpenseCategoryController.php:40
 * @route '/b/{business}/categories/{expenseCategory}'
 */
const updateForm = (
    args:
        | {
              business: number | { id: number };
              expenseCategory: number | { id: number };
          }
        | [
              business: number | { id: number },
              expenseCategory: number | { id: number },
          ],
    options?: RouteQueryOptions,
): RouteFormDefinition<'post'> => ({
    action: update.url(args, {
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'PUT',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        },
    }),
    method: 'post',
});

/**
 * @see \App\Http\Controllers\ExpenseCategoryController::update
 * @see app/Http/Controllers/ExpenseCategoryController.php:40
 * @route '/b/{business}/categories/{expenseCategory}'
 */
updateForm.put = (
    args:
        | {
              business: number | { id: number };
              expenseCategory: number | { id: number };
          }
        | [
              business: number | { id: number },
              expenseCategory: number | { id: number },
          ],
    options?: RouteQueryOptions,
): RouteFormDefinition<'post'> => ({
    action: update.url(args, {
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'PUT',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        },
    }),
    method: 'post',
});

update.form = updateForm;

const categories = {
    index: Object.assign(index, index),
    store: Object.assign(store, store),
    update: Object.assign(update, update),
};

export default categories;
