import {
    queryParams,
    type RouteQueryOptions,
    type RouteDefinition,
    type RouteFormDefinition,
    applyUrlDefaults,
} from './../../../../wayfinder';
/**
 * @see \App\Http\Controllers\MeController::__invoke
 * @see app/Http/Controllers/MeController.php:19
 * @route '/b/{business}/me'
 */
const MeController = (
    args:
        | { business: number | { id: number } }
        | [business: number | { id: number }]
        | number
        | { id: number },
    options?: RouteQueryOptions,
): RouteDefinition<'get'> => ({
    url: MeController.url(args, options),
    method: 'get',
});

MeController.definition = {
    methods: ['get', 'head'],
    url: '/b/{business}/me',
} satisfies RouteDefinition<['get', 'head']>;

/**
 * @see \App\Http\Controllers\MeController::__invoke
 * @see app/Http/Controllers/MeController.php:19
 * @route '/b/{business}/me'
 */
MeController.url = (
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
        MeController.definition.url
            .replace('{business}', parsedArgs.business.toString())
            .replace(/\/+$/, '') + queryParams(options)
    );
};

/**
 * @see \App\Http\Controllers\MeController::__invoke
 * @see app/Http/Controllers/MeController.php:19
 * @route '/b/{business}/me'
 */
MeController.get = (
    args:
        | { business: number | { id: number } }
        | [business: number | { id: number }]
        | number
        | { id: number },
    options?: RouteQueryOptions,
): RouteDefinition<'get'> => ({
    url: MeController.url(args, options),
    method: 'get',
});

/**
 * @see \App\Http\Controllers\MeController::__invoke
 * @see app/Http/Controllers/MeController.php:19
 * @route '/b/{business}/me'
 */
MeController.head = (
    args:
        | { business: number | { id: number } }
        | [business: number | { id: number }]
        | number
        | { id: number },
    options?: RouteQueryOptions,
): RouteDefinition<'head'> => ({
    url: MeController.url(args, options),
    method: 'head',
});

/**
 * @see \App\Http\Controllers\MeController::__invoke
 * @see app/Http/Controllers/MeController.php:19
 * @route '/b/{business}/me'
 */
const MeControllerForm = (
    args:
        | { business: number | { id: number } }
        | [business: number | { id: number }]
        | number
        | { id: number },
    options?: RouteQueryOptions,
): RouteFormDefinition<'get'> => ({
    action: MeController.url(args, options),
    method: 'get',
});

/**
 * @see \App\Http\Controllers\MeController::__invoke
 * @see app/Http/Controllers/MeController.php:19
 * @route '/b/{business}/me'
 */
MeControllerForm.get = (
    args:
        | { business: number | { id: number } }
        | [business: number | { id: number }]
        | number
        | { id: number },
    options?: RouteQueryOptions,
): RouteFormDefinition<'get'> => ({
    action: MeController.url(args, options),
    method: 'get',
});

/**
 * @see \App\Http\Controllers\MeController::__invoke
 * @see app/Http/Controllers/MeController.php:19
 * @route '/b/{business}/me'
 */
MeControllerForm.head = (
    args:
        | { business: number | { id: number } }
        | [business: number | { id: number }]
        | number
        | { id: number },
    options?: RouteQueryOptions,
): RouteFormDefinition<'get'> => ({
    action: MeController.url(args, {
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'HEAD',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        },
    }),
    method: 'get',
});

MeController.form = MeControllerForm;

export default MeController;
