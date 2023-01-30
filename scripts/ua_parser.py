# Parse UA string from a file and produces a .csv file with the UA details

from user_agents import parse
import csv


def get_os(user_agent):
    # os_family, os_version
    _os = user_agent.os
    return _os.family, _os.version_string


def get_browser(user_agent):
    # browser_family, browser_version
    _browser = user_agent.browser
    return _browser.family, _browser.version_string


def get_device_info(user_agent):
    device_type = ""
    if user_agent.is_mobile is True:
        device_type = "Mobile"
    elif user_agent.is_tablet is True:
        device_type = "Tablet"
    elif user_agent.is_pc is True:
        device_type = "PC"
    elif user_agent.is_bot is True:
        device_type = "Bot"

    touch = user_agent.is_touch_capable

    return device_type, touch


def get_device(user_agent):
    # device_family, device_brand, device_model
    _device = user_agent.device
    return _device.family, _device.brand, _device.model


def get_ua_details(ua_string):
    if ua_string is None:
        raise ValueError("No ua_string provided")

    user_agent = parse(ua_string)

    if user_agent is None:
        raise ValueError("Couldn't parse ua_string")

    os_family, os_version = get_os(user_agent)
    browser_family, browser_version = get_browser(user_agent)
    device_family, device_brand, device_model = get_device(user_agent)
    device_type, touch = get_device_info(user_agent)

    return [
        os_family,
        os_version,
        browser_family,
        browser_version,
        device_family,
        device_brand,
        device_model,
        device_type,
        touch
    ]


def read_ua_txt():
    ua_file = open("ua.txt", "r")
    return ua_file.read().splitlines()


ua_list = read_ua_txt()

with open("ua.csv", "w") as csvfile:
    csvwriter = csv.writer(csvfile, delimiter=',')
    csvwriter.writerow(["os_family", "os_version", "browser_family", "browser_version",
                       "device_family", "device_brand", "device_model", "device_type", "touch"])
    for ua_string in ua_list:
        csvwriter.writerow(get_ua_details(ua_string))
