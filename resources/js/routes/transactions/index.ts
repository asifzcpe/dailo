import {
    queryParams,
    type RouteQueryOptions,
    type RouteDefinition,
    type RouteFormDefinition,
    applyUrlDefaults,
} from './../../wayfinder';
/**
 * @see \App\Http\Controllers\TransactionController::__invoke
 * @see app/Http/Controllers/TransactionController.php:13
 * @route '/b/{business}/transactions'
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
    url: '/b/{business}/transactions',
} satisfies RouteDefinition<['get', 'head']>;

/**
 * @see \App\Http\Controllers\TransactionController::__invoke
 * @see app/Http/Controllers/TransactionController.php:13
 * @route '/b/{business}/transactions'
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
 * @see \App\Http\Controllers\TransactionController::__invoke
 * @see app/Http/Controllers/TransactionController.php:13
 * @route '/b/{business}/transactions'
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
 * @see \App\Http\Controllers\TransactionController::__invoke
 * @see app/Http/Controllers/TransactionController.php:13
 * @route '/b/{business}/transactions'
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
 * @see \App\Http\Controllers\TransactionController::__invoke
 * @see app/Http/Controllers/TransactionController.php:13
 * @route '/b/{business}/transactions'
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
 * @see \App\Http\Controllers\TransactionController::__invoke
 * @see app/Http/Controllers/TransactionController.php:13
 * @route '/b/{business}/transactions'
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
 * @see \App\Http\Controllers\TransactionController::__invoke
 * @see app/Http/Controllers/TransactionController.php:13
 * @route '/b/{business}/transactions'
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

const transactions = {
    index: Object.assign(index, index),
};

export default transactions;
