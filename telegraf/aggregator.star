# starlark script
# parallel processing

# TODO: fix timing, handle cases like reflow of older queued metrics

load('time.star', 'time')

# state this is the only mutable object
# other objects are freezed and can't be mutated
state = {}

#### Data strucuture schema for state object ####
# state: {
#   timings: {
#     "last_push": <time>   // gets updated after each push
#   },
#   metrics: {
#     [name]: {             // also called aggregate
#       name,
#       tags,
#       fields: {
#         [k]: [v]
#       }
#     }
#   }
# }

def add(metric):
    """
    The Starlark code should contain a function called add that takes a metric as argument.
    The function will be called with each metric to add, and doesn't return anything.
    """
    name = metric.name or "unknown_metric"
    tags = metric.tags or {}
    fields = metric.fields or {}
    metrics_type = tags["metrics_type"]
    # print("metric.time", metric.time)
    metrics = state.get("metrics")
    timings = state.get("timings")
    
    # Define the top level fields
    if metrics == None:
        metrics = {}
        state["metrics"] = metrics
    if timings == None:
        timings = {
            "last_push": time.now()
        }
        state["timings"] = timings
    if metrics_type == None:
        return

    aggregate = metrics.get(name)
    
    if aggregate == None:
        aggregate = {
            "name": name,
            "tags": tags,
            "fields": {},
        }
    if metrics_type == "nginx_logs":
        request_type = fields["request_type"]
        response_code = fields["response_code"]
        if request_type != None:
            if request_type in aggregate["fields"]:
                aggregate["fields"][request_type] += 1
            else:
                aggregate["fields"][request_type] = 1
        if response_code != None:
            if response_code in aggregate["fields"]:
                aggregate["fields"][response_code] += 1
                aggregate["fields"][response_code[0] + "XX"] += 1
            else:
                aggregate["fields"][response_code] = 1
                aggregate["fields"][response_code[0] + "XX"] = 1
        if (request_type != None) and (response_code != None):
            if "total" in aggregate["fields"]:
                aggregate["fields"]["total"] += 1
            else:
                aggregate["fields"]["total"] = 1
        metrics[name] = aggregate

def push():
    """
    The Starlark code should also contain a function called push that doesn't take any argument.
    The function will be called to compute the aggregation, and returns the metrics to push to the accumulator.
    Note: It can be called before add, so properly handle all cases where some values are not defined
    """
    final_metrics = []
    timings = state.get("timings")
    metrics = state.get("metrics")
    if (timings == None) or (metrics == None):
        return []
    
    interval = time.now() - timings["last_push"]
    timings["last_push"] = time.now()
    
    for name in metrics:
        fields = {}
        metric = metrics[name]
        tags = metric["tags"]
        metrics_type = tags["metrics_type"]
        if metrics_type == "nginx_logs":
            for k, v in metric["fields"].items():
                fields[k] = v / interval.seconds
            m = Metric(name + "_star", tags, fields)
            final_metrics.append(m)
    return final_metrics

def reset():
    """
    The Starlark code should also contain a function called reset that doesn't take any argument.
    The function will be called to reset the plugin, and doesn't return anything.
    """
    state.clear()
