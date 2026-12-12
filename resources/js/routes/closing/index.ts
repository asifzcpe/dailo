import {
    queryParams,
    type RouteQueryOptions,
    type RouteDefinition,
    type RouteFormDefinition,
    applyUrlDefaults,
    validateParameters,
} from './../../wayfinder';
/**
 * @see \App\Http\Controllers\ClosingController::show
 * @see app/Http/Controllers/ClosingController.php:20
 * @route '/b/{business}/closing/{date?}'
 */
export const show = (
    args:
        | { business: number | { id: number }; date?: string | number }
        | [business: number | { id: number }, date: string | number],
    options?: RouteQueryOptions,
): RouteDefinition<'get'> => ({
    url: show.url(args, options),
    method: 'get',
});

show.definition = {
    methods: ['get', 'head'],
    url: '/b/{business}/closing/{date?}',
} satisfies RouteDefinition<['get', 'head']>;

/**
 * @see \App\Http\Controllers\ClosingController::show
 * @see app/Http/Controllers/ClosingController.php:20
 * @route '/b/{business}/closing/{date?}'
 */
show.url = (
    args:
        | { business: number | { id: number }; date?: string | number }
        | [business: number | { id: number }, date: string | number],
    options?: RouteQueryOptions,
) => {
    if (Array.isArray(args)) {
        args = {
            business: args[0],
            date: args[1],
        };
    }

    args = applyUrlDefaults(args);

    validateParameters(args, ['date']);

    const parsedArgs = {
        business:
            typeof args.business === 'object'
                ? args.business.id
                : args.business,
        date: args.date,
    };

    return (
        show.definition.url
            .replace('{business}', parsedArgs.business.toString())
            .replace('{date?}', parsedArgs.date?.toString() ?? '')
            .replace(/\/+$/, '') + queryParams(options)
    );
};

/**
 * @see \App\Http\Controllers\ClosingController::show
 * @see app/Http/Controllers/ClosingController.php:20
 * @route '/b/{business}/closing/{date?}'
 */
show.get = (
    args:
        | { business: number | { id: number }; date?: string | number }
        | [business: number | { id: number }, date: string | number],
    options?: RouteQueryOptions,
): RouteDefinition<'get'> => ({
    url: show.url(args, options),
    method: 'get',
});

/**
 * @see \App\Http\Controllers\ClosingController::show
 * @see app/Http/Controllers/ClosingController.php:20
 * @route '/b/{business}/closing/{date?}'
 */
show.head = (
    args:
        | { business: number | { id: number }; date?: string | number }
        | [business: number | { id: number }, date: string | number],
    options?: RouteQueryOptions,
): RouteDefinition<'head'> => ({
    url: show.url(args, options),
    method: 'head',
});

/**
 * @see \App\Http\Controllers\ClosingController::show
 * @see app/Http/Controllers/ClosingController.php:20
 * @route '/b/{business}/closing/{date?}'
 */
const showForm = (
    args:
        | { business: number | { id: number }; date?: string | number }
        | [business: number | { id: number }, date: string | number],
    options?: RouteQueryOptions,
): RouteFormDefinition<'get'> => ({
    action: show.url(args, options),
    method: 'get',
});

/**
 * @see \App\Http\Controllers\ClosingController::show
 * @see app/Http/Controllers/ClosingController.php:20
 * @route '/b/{business}/closing/{date?}'
 */
showForm.get = (
    args:
        | { business: number | { id: number }; date?: string | number }
        | [business: number | { id: number }, date: string | number],
    options?: RouteQueryOptions,
): RouteFormDefinition<'get'> => ({
    action: show.url(args, options),
    method: 'get',
});

/**
 * @see \App\Http\Controllers\ClosingController::show
 * @see app/Http/Controllers/ClosingController.php:20
 * @route '/b/{business}/closing/{date?}'
 */
showForm.head = (
    args:
        | { business: number | { id: number }; date?: string | number }
        | [business: number | { id: number }, date: string | number],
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
 * @see \App\Http\Controllers\ClosingController::store
 * @see app/Http/Controllers/ClosingController.php:53
 * @route '/b/{business}/closing/{date}'
 */
export const store = (
    args:
        | { business: number | { id: number }; date: string | number }
        | [business: number | { id: number }, date: string | number],
    options?: RouteQueryOptions,
): RouteDefinition<'post'> => ({
    url: store.url(args, options),
    method: 'post',
});

store.definition = {
    methods: ['post'],
    url: '/b/{business}/closing/{date}',
} satisfies RouteDefinition<['post']>;

/**
 * @see \App\Http\Controllers\ClosingController::store
 * @see app/Http/Controllers/ClosingController.php:53
 * @route '/b/{business}/closing/{date}'
 */
store.url = (
    args:
        | { business: number | { id: number }; date: string | number }
        | [business: number | { id: number }, date: string | number],
    options?: RouteQueryOptions,
) => {
    if (Array.isArray(args)) {
        args = {
            business: args[0],
            date: args[1],
        };
    }

    args = applyUrlDefaults(args);

    const parsedArgs = {
        business:
            typeof args.business === 'object'
                ? args.business.id
                : args.business,
        date: args.date,
    };

    return (
        store.definition.url
            .replace('{business}', parsedArgs.business.toString())
            .replace('{date}', parsedArgs.date.toString())
            .replace(/\/+$/, '') + queryParams(options)
    );
};

/**
 * @see \App\Http\Controllers\ClosingController::store
 * @see app/Http/Controllers/ClosingController.php:53
 * @route '/b/{business}/closing/{date}'
 */
store.post = (
    args:
        | { business: number | { id: number }; date: string | number }
        | [business: number | { id: number }, date: string | number],
    options?: RouteQueryOptions,
): RouteDefinition<'post'> => ({
    url: store.url(args, options),
    method: 'post',
});

/**
 * @see \App\Http\Controllers\ClosingController::store
 * @see app/Http/Controllers/ClosingController.php:53
 * @route '/b/{business}/closing/{date}'
 */
const storeForm = (
    args:
        | { business: number | { id: number }; date: string | number }
        | [business: number | { id: number }, date: string | number],
    options?: RouteQueryOptions,
): RouteFormDefinition<'post'> => ({
    action: store.url(args, options),
    method: 'post',
});

/**
 * @see \App\Http\Controllers\ClosingController::store
 * @see app/Http/Controllers/ClosingController.php:53
 * @route '/b/{business}/closing/{date}'
 */
storeForm.post = (
    args:
        | { business: number | { id: number }; date: string | number }
        | [business: number | { id: number }, date: string | number],
    options?: RouteQueryOptions,
): RouteFormDefinition<'post'> => ({
    action: store.url(args, options),
    method: 'post',
});

store.form = storeForm;

const closing = {
    show: Object.assign(show, show),
    store: Object.assign(store, store),
};

export default closing;
